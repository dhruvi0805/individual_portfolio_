/** Frame proportions, as shares of the strip's height. Each cell is a whole number of sprocket holes. */
const CELL = 0.98;
const FRAME_H = 0.6;
const FRAME_W = FRAME_H * 1.5;
const HOLES = 8;
const INTRO_SECONDS = 1.8;
export const FILM_BORDER_WIDTH = 5 * 96 / (25.4 * 8);
const FILM_BORDER_RGB = [215, 218, 128] as const;
const FILM_BORDER_OPACITY = 0.1;
export const FILM_BORDER_COLOR = `rgb(${FILM_BORDER_RGB.join(' ')} / ${FILM_BORDER_OPACITY})`;
/** Half the camera's vertical field of view is 15°: one unit is one CSS pixel where the film is flat. */
const FOCAL = 1 / Math.tan((15 * Math.PI) / 180);

/* Every frame of film is a flat plane; this bends them all along one curve, so the strip runs off both
   edges of the screen arcing gently away, flows in a slow wave and twists a little like a loose length of
   film. Dragging fast bends it harder. `place` below runs the same curve in JavaScript, so clicks and
   hovers land on the frame you see. */
const vertex = `#version 300 es
in vec2 aPos;
uniform float uS;
uniform float uW;
uniform float uCanvasH;
uniform float uH;
uniform float uU;
uniform float uTime;
uniform float uVel;
uniform float uBend;
uniform float uHoverS;
uniform float uHover;
out vec2 vUv;
out float vShade;
out float vS;
void main() {
  vUv = vec2(aPos.x + 0.5, 0.5 - aPos.y);
  float S = uS + aPos.x * uU;
  vS = S;
  float ly = aPos.y * uH;
  float n = S / (uW * 0.5);
  float a = uBend * (0.2 * n * abs(n) + 0.07 * sin(uTime * 0.45 + S * 0.0032)) + uVel * 0.006 * n;
  float wave = uBend * (0.065 + abs(uVel) * 0.007) * sin(S * 0.0038 - uTime * 0.6) * uH;
  // Hover: the film rises toward you in one smooth bump centred on the frame under the pointer, as if lifted
  // from underneath, and the light gathers there while the rest of the roll dims a little.
  float g = exp(-pow((S - uHoverS) / (uU * 0.85), 2.0));
  vec3 p = vec3(S, ly * cos(a) + wave + uHover * 0.05 * uH * g, ly * sin(a) - uBend * 0.035 * n * n * uW + uHover * 46.0 * g);
  vShade = (0.8 + 0.2 * cos(a)) * clamp(1.0 + p.z / (uW * 0.75), 0.55, 1.0) * (1.0 + uHover * (0.05 * g - 0.16 * (1.0 - g)));
  float f = ${FOCAL.toFixed(6)};
  float depth = uCanvasH * 0.5 * f - p.z;
  gl_Position = vec4(f * p.x * uCanvasH / uW, f * p.y, 0.0, depth);
}`;

/* The film (base, holes, edge printing and photo, drawn into one texture per item), shaded by how far
   it turns from the light; the holes are cut right through. */
const fragment = `#version 300 es
precision highp float;
in vec2 vUv;
in float vShade;
in float vS;
uniform float uHead;
uniform float uH;
uniform float uBorderWidth;
uniform vec3 uBorderColor;
uniform float uArtworkZoom;
uniform float uActiveFrame;
uniform sampler2D uTex;
out vec4 outColor;
void main() {
  if (vS < uHead) discard;
  float inset = uBorderWidth / uH;
  if (vUv.y < inset || vUv.y > 1.0 - inset || vS - uHead < uBorderWidth) {
    outColor = vec4(uBorderColor * ${FILM_BORDER_OPACITY}, ${FILM_BORDER_OPACITY});
    return;
  }
  vec2 filmUv = vec2(vUv.x, (vUv.y - inset) / (1.0 - 2.0 * inset));
  vec2 fromCenter = filmUv - vec2(0.5);
  if (abs(fromCenter.x) < ${(FRAME_W / CELL / 2).toFixed(6)} && abs(fromCenter.y) < ${(FRAME_H / 2).toFixed(6)}) {
    filmUv = vec2(0.5) + fromCenter / uArtworkZoom;
  }
  vec4 c = texture(uTex, filmUv);
  if (c.a < 0.5) discard;
  outColor = vec4(c.rgb * vShade * (1.0 + uActiveFrame * 0.17), 1.0);
}`;

const mod = (n: number, m: number) => ((n % m) + m) % m;

type ReelItem = { title: string; href: string; src?: string; color: string }

export function mountFilmReel(
  host: HTMLDivElement,
  el: HTMLCanvasElement,
  items: ReelItem[],
  setCurrent: (index: number) => void,
  setReady: (ready: boolean) => void,
  skipEntrance: () => boolean,
  finishEntrance: () => void,
  openProject: (index: number) => void,
  highlightCenter: () => boolean,
) {
  const gl = el.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!gl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;

  }
  // If the browser takes the GPU away and gives it back, start over with a fresh context.
  const onLost = (e: Event) => {
    e.preventDefault();
    setReady(false);
  };
  const onRestored = () => host.dispatchEvent(new Event("filmrestore"));

  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  const vs = shader(gl.VERTEX_SHADER, vertex);
  const fs = shader(gl.FRAGMENT_SHADER, fragment);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  const u = (name: string) => {
    if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(program, name));
    return uniforms.get(name)!;
  };

  // One plane, cut into 40 columns so it can bend, shared by every frame.
  const columns = 40;
  const verts: number[] = [];
  for (let c = 0; c < columns; c++) {
    const [x0, x1] = [c / columns - 0.5, (c + 1) / columns - 0.5];
    verts.push(x0, -0.5, x1, -0.5, x0, 0.5, x0, 0.5, x1, -0.5, x1, 0.5);
  }
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  // One texture per item: blank film until its photo is drawn in.
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  const textures = items.map(() => {
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([16, 22, 11, 255]));
    return tex;
  });

  const n = items.length;
  // The roll loops, so short lists repeat until there's enough film to run off both edges.
  const slots = n * Math.ceil(24 / n);
  const along = new Float32Array(slots);
  // The hover bump: where along the film it sits (eased toward the frame under the pointer) and how high.
  let bumpS = 0;
  let bump = 0;
  let loaded = false;
  let intro: number | null = null;
  let width = 1;
  let height = 1;
  let stripH = 1;
  let unit = 1;
  let time = 0;
  let vel = 0;
  let shown = -1;

  // The roll's offset in px, and its speed in px per 60th of a second (drags and throws feel the same at any refresh rate).
  let x = 0;
  let v = 0;
  let drift = 0;
  let pointer: PointerEvent | null = null;
  let moved = false;
  let drag: { start: number; x: number; last: number; t: number } | null = null;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, el.clientWidth);
    height = Math.max(1, el.clientHeight);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    if (el.width !== pixelWidth) el.width = pixelWidth;
    if (el.height !== pixelHeight) el.height = pixelHeight;
    // Preserve the centered frame when the viewport changes size.
    const offset = unit === 1 ? 0 : x / unit;
    stripH = host.clientHeight;
    unit = stripH * CELL;
    const resizedX = offset * unit;
    if (drag) drag.x += resizedX - x;
    x = resizedX;
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  const introPull = (elapsed: number) => width * 1.8 * (1 - elapsed / INTRO_SECONDS) ** 3;

  const centre = (k: number, pull: number) => {
    const loop = unit * slots;
    return mod(k * unit + x + pull + loop / 2, loop) - loop / 2;
  };

  // The bent position of a point on the film, projected to px from the canvas's top left (the shader's curve).
  const project = (S: number, ly: number) => {
    const b = 1;
    const nn = S / (width * 0.5);
    const a = b * (0.2 * nn * Math.abs(nn) + 0.07 * Math.sin(time * 0.45 + S * 0.0032)) + vel * 0.006 * nn;
    const wave = b * (0.065 + Math.abs(vel) * 0.007) * Math.sin(S * 0.0038 - time * 0.6) * stripH;
    const px = S;
    const lift = bump * Math.exp(-Math.pow((S - bumpS) / (unit * 0.85), 2));
    const py = ly * Math.cos(a) + wave + lift * 0.05 * stripH;
    const pz = ly * Math.sin(a) - b * 0.035 * nn * nn * width + lift * 46;
    const w = height * 0.5 * FOCAL - pz;
    const sx = (FOCAL * px * height) / width / w;
    const sy = (FOCAL * py) / w;
    return { x: ((sx + 1) / 2) * width, y: ((1 - sy) / 2) * height };
  };
  // The frame under a point, nearest the middle when two overlap, or -1.
  const pick = (px: number, py: number) => {
    const fw = stripH * FRAME_W;
    const fh = (stripH - 2 * FILM_BORDER_WIDTH) * FRAME_H;
    let best = -1;
    for (let k = 0; k < slots; k++) {
      const s = along[k];
      if (Math.abs(s) > width * 0.75) continue;
      const poly: { x: number; y: number }[] = [];
      for (const side of [1, -1]) {
        for (let i = 0; i <= 6; i++) {
          const t = side === 1 ? i / 6 : 1 - i / 6;
          poly.push(project(s - fw / 2 + fw * t, (side * fh) / 2));
        }
      }
      let inside = false;
      for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
        const [pa, pb] = [poly[a], poly[b]];
        if (pa.y > py !== pb.y > py && px < ((pb.x - pa.x) * (py - pa.y)) / (pb.y - pa.y) + pa.x) inside = !inside;
      }
      if (inside && (best < 0 || Math.abs(s) < Math.abs(along[best]))) best = k;
    }
    return best;
  };

  const draw = (head: number, selectedSlot?: number, artworkZoom = 1, activeSlot?: number) => {
    gl.viewport(0, 0, el.width, el.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindVertexArray(vao);
    gl.uniform1f(u("uW"), width);
    gl.uniform1f(u("uCanvasH"), height);
    gl.uniform1f(u("uH"), stripH);
    gl.uniform1f(u("uU"), unit);
    gl.uniform1f(u("uTime"), time);
    gl.uniform1f(u("uVel"), vel);
    gl.uniform1f(u("uBend"), 1);
    gl.uniform1f(u("uHoverS"), bumpS);
    gl.uniform1f(u("uHover"), bump);
    gl.uniform1f(u("uHead"), head);
    gl.uniform1f(u("uBorderWidth"), FILM_BORDER_WIDTH);
    gl.uniform3f(u("uBorderColor"), FILM_BORDER_RGB[0] / 255, FILM_BORDER_RGB[1] / 255, FILM_BORDER_RGB[2] / 255);
    gl.uniform1i(u("uTex"), 0);
    gl.activeTexture(gl.TEXTURE0);
    // Furthest first, so frames curving away sit behind the ones in front.
    const order = Array.from({ length: slots }, (_, k) => k)
      .filter((k) => Math.abs(along[k]) < width * 1.6)
      .sort((a, b) => Math.abs(along[b]) - Math.abs(along[a]));
    for (const k of order) {
      gl.uniform1f(u("uArtworkZoom"), k === selectedSlot ? artworkZoom : 1);
      gl.uniform1f(u("uActiveFrame"), k === activeSlot ? 1 : 0);
      gl.uniform1f(u("uS"), along[k]);
      gl.bindTexture(gl.TEXTURE_2D, textures[k % n]);
      gl.drawArrays(gl.TRIANGLES, 0, verts.length / 2);
    }
    gl.bindVertexArray(null);
  };

  const centerDuration = 320;
  const liftDuration = 560;
  let selection: { slot: number; origin: number; elapsed: number; openCaseStudy: boolean; opened: boolean } | undefined;
  let raf = 0;
  let last = 0;
  let onScreen = true;
  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const k = dt * 60;
    let pull = 0;
    let pullVelocity = 0;
    let entranceFinished = false;
    if (intro !== null) {
      if (skipEntrance()) {
        intro = null;
      } else {
        const previousPull = introPull(intro);
        intro = Math.min(INTRO_SECONDS, intro + dt);
        pull = introPull(intro);
        pullVelocity = k > 0 ? (pull - previousPull) / k : 0;
        if (intro === INTRO_SECONDS) {
          intro = null;
          entranceFinished = true;
        }
      }
    }
    const autoplay = loaded && intro === null && !drag && (!selection || selection.opened);
    const targetDrift = autoplay ? -24 : 0;
    const driftResponse = 1 - Math.exp(-dt * 9);
    drift += (targetDrift - drift) * driftResponse;
    if (!drag && (!selection || selection.opened)) {
      const friction = 0.94 ** k;
      x += v * (1 - friction) / -Math.log(0.94) + drift * dt;
      v *= friction;
      if (Math.abs(v) < 0.02) v = 0;
    }
    if (loaded) time += intro !== null ? dt : dt * Math.min(1, Math.abs(drift) / 24);
    vel += (Math.max(-10, Math.min(10, v + pullVelocity)) - vel) * (1 - 0.88 ** k);
    if (selection) {
      selection.elapsed += dt * 1000;
      if (!selection.opened) {
        const progress = Math.min(1, selection.elapsed / centerDuration);
        const ease = progress * progress * (3 - 2 * progress);
        const offset = mod(selection.slot + selection.origin + slots / 2, slots) - slots / 2;
        x = (selection.origin - offset * ease) * unit;
        if (progress === 1) {
          if (selection.openCaseStudy) {
            selection.opened = true;
            openProject(selection.slot % n);
          } else selection = undefined;
        }
      }
    }
    for (let s = 0; s < slots; s++) along[s] = centre(s, pull);
    // A stationary mouse highlights whichever frame has scrolled under it.
    let target = -1;
    if (loaded && intro === null && pointer && !drag) {
      const p = local(pointer);
      target = pick(p.x, p.y);
    }
    host.toggleAttribute("data-over", target >= 0);
    if (target >= 0) {
      bumpS = bump < 0.02 ? along[target] : bumpS + (along[target] - bumpS) * (1 - 0.8 ** k);
      bump += (1 - bump) * (1 - 0.9 ** k);
    } else bump += (0 - bump) * (1 - 0.88 ** k);
    const artworkZoom = selection?.opened
      ? 1 + 0.18 * Math.min(1, (selection.elapsed - centerDuration) / liftDuration)
      : 1;
    // The foreground highlight and project details share the same centered frame.
    let middle = 0;
    for (let s = 1; s < slots; s++) if (Math.abs(along[s]) < Math.abs(along[middle])) middle = s;
    draw(intro === null ? -1e9 : pull - width * 1.2, selection?.opened ? selection.slot : undefined,
      artworkZoom, highlightCenter() ? middle : undefined);
    if (entranceFinished) finishEntrance();
    const next = middle % n;
    if (next !== shown) setCurrent((shown = next));
    raf = onScreen && !document.hidden ? requestAnimationFrame(tick) : 0;
    if (!raf) last = 0;
  };
  const run = () => {
    if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
  };
  const updatePlayback = () => {
    if (!onScreen || document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    } else run();
  };
  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    updatePlayback();
  });
  io.observe(host);
  document.addEventListener("visibilitychange", updatePlayback);

  // Prepare the film textures before revealing the cut head.
  let stopped = false;
  const build = async () => {
    const mono = "monospace";
    const C = 512;
    const w = Math.round(C * CELL);
    await Promise.all(
      items.map(async (item, i) => {
        const img = item.src ? await new Promise<HTMLImageElement | null>((resolve) => {
          const im = new Image();
          im.crossOrigin = "anonymous";
          im.onload = () => resolve(im);
          im.onerror = () => resolve(null);
          im.src = item.src!;
        }) : null;
        if (stopped || gl.isContextLost()) return;
        const c = document.createElement("canvas");
        c.width = w;
        c.height = C;
        const ctx = c.getContext("2d")!;
        ctx.fillStyle = "#10160b";
        ctx.fillRect(0, 0, w, C);
        // Sprocket holes, cut right through.
        const pitch = w / HOLES;
        const rim = 3;
        ctx.fillStyle = FILM_BORDER_COLOR;
        for (let k = 0; k < HOLES; k++) {
          for (const y of [C * 0.025, C * (1 - 0.025 - 0.055)]) {
            const left = k * pitch + pitch * 0.3;
            const holeWidth = pitch * 0.4;
            const holeHeight = C * 0.055;
            ctx.beginPath();
            ctx.roundRect(left, y, holeWidth, holeHeight, rim);
            ctx.fill();
            ctx.globalCompositeOperation = "destination-out";
            ctx.beginPath();
            ctx.rect(left + rim, y + rim, holeWidth - 2 * rim, holeHeight - 2 * rim);
            ctx.fill();
            ctx.globalCompositeOperation = "source-over";
          }
        }
        // Edge printing, grey on the black.
        ctx.fillStyle = "#9d9d99";
        ctx.font = `500 ${Math.round(C * 0.04)}px ${mono}`;
        ctx.textBaseline = "middle";
        const fx = (w - C * FRAME_W) / 2;
        ctx.fillText(`${i + 4}  ▸ ${i + 4}A`, fx + C * 0.02, C * 0.87);
        if (i % 3 === 0) ctx.fillText("SELECTED WORK", w * 0.45, C * 0.13);
        // The photo, cover-fitted into a 3:2 frame with softly rounded corners.
        const fw = C * FRAME_W;
        const fh = C * FRAME_H;
        const fy = (C - fh) / 2;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(fx, fy, fw, fh, 4);
        ctx.clip();
        if (img) {
          const scale = Math.max(fw / img.naturalWidth, fh / img.naturalHeight);
          const [sw, sh] = [fw / scale, fh / scale];
          ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, fx, (C - fh) / 2, fw, fh);
        } else {
          ctx.fillStyle = item.color;
          ctx.fillRect(fx, fy, fw, fh);
          ctx.fillStyle = "#10160b";
          ctx.font = "900 62px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.translate(w / 2, C / 2);
          ctx.fillText(item.title, 0, 0, fw - 48);
        }
        ctx.restore();
        gl.bindTexture(gl.TEXTURE_2D, textures[i]);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      }),
    );
    if (!stopped && !gl.isContextLost()) {
      intro = skipEntrance() ? null : 0;
      loaded = true;
      setReady(true);
    }
  };
  void build().catch(() => { if (!stopped) setReady(false); });

  const local = (e: PointerEvent | MouseEvent) => {
    const r = el.getBoundingClientRect();
    return { x: (e.clientX - r.left) * width / r.width, y: (e.clientY - r.top) * height / r.height };
  };
  const down = (e: PointerEvent) => {
    if (!loaded || intro !== null || gl.isContextLost() || e.button !== 0 || !e.isPrimary) return;
    drag = { start: e.clientX, x, last: e.clientX, t: performance.now() };
    moved = false;
    v = 0;
  };
  const move = (e: PointerEvent) => {
    if (pointer && e.pointerType === "mouse") pointer = e;
    if (!drag || !e.isPrimary) return;
    const dx = e.clientX - drag.start;
    const scale = el.getBoundingClientRect().width / width;
    if (Math.abs(dx) > 6 && !moved) {
      moved = true;
      if (selection && !selection.opened) selection = undefined;
      // Keeps the drag when the pointer leaves the reel; a pointer that's already gone drags without it.
      try {
        host.setPointerCapture(e.pointerId);
      } catch {}
      host.dataset.dragging = "";
    }
    if (!moved) return;
    const now = performance.now();
    const elapsed = Math.max(now - drag.t, 1);
    const speed = ((e.clientX - drag.last) / (elapsed * scale)) * 16;
    v += (Math.max(-40, Math.min(40, speed)) - v) * (1 - Math.exp(-elapsed / 28));
    drag.last = e.clientX;
    drag.t = now;
    x = drag.x + dx / scale;
  };
  const up = (e: PointerEvent) => {
    if (!e.isPrimary || !drag) return;
    if (e.type === "pointercancel" || performance.now() - drag.t > 80) v = 0;
    drag = null;
    delete host.dataset.dragging;
  };
  const centerProject = (slot: number, openCaseStudy = true) => {
    drift = 0;
    v = 0;
    selection = { slot, origin: x / unit, elapsed: 0, openCaseStudy, opened: false };
    run();
  };

  const closeProject = () => {
    selection = undefined;
  };

  const selectProject = (event: Event) => {
    if (!loaded || intro !== null || gl.isContextLost()) return;
    const index = (event as CustomEvent<number>).detail;
    let closest = index;
    for (let slot = index + n; slot < slots; slot += n) {
      if (Math.abs(along[slot]) < Math.abs(along[closest])) closest = slot;
    }
    event.preventDefault();
    centerProject(closest);
  };

  const stepProject = (event: Event) => {
    if (!loaded || intro !== null || gl.isContextLost()) return;
    const direction = (event as CustomEvent<number>).detail;
    const slot = selection?.slot ?? Math.round(-x / unit);
    event.preventDefault();
    centerProject(mod(slot + direction, slots), false);
  };

  const click = (e: MouseEvent) => {
    if (!loaded || intro !== null || gl.isContextLost() || moved) return;
    const p = local(e);
    const k = pick(p.x, p.y);
    if (k < 0) return;
    const item = items[k % n];
    if (e.ctrlKey || e.metaKey || e.shiftKey) {
      window.open(item.href, "_blank", "noopener");
    } else if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      centerProject(k);
    } else {
      window.location.assign(item.href);
    }
  };
  // Sideways swipes only; the page keeps its vertical scroll.
  const wheel = (e: WheelEvent) => {
    if (!loaded || intro !== null || gl.isContextLost() || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (selection && !selection.opened) selection = undefined;
    v = Math.max(-40, Math.min(40, v - e.deltaX * 0.08));
  };
  const enter = (e: PointerEvent) => {
    if (e.pointerType === "mouse") pointer = e;
  };
  const leave = () => {
    pointer = null;
    delete host.dataset.over;
  };

  el.addEventListener("webglcontextlost", onLost);
  el.addEventListener("webglcontextrestored", onRestored);
  host.addEventListener("pointerdown", down);
  host.addEventListener("filmclose", closeProject);
  host.addEventListener("filmselect", selectProject);
  host.addEventListener("filmstep", stepProject);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  host.addEventListener("click", click);
  host.addEventListener("wheel", wheel, { passive: false });
  host.addEventListener("pointerenter", enter);
  host.addEventListener("pointerleave", leave);
  resize();
  run();

  return () => {
    stopped = true;
    host.removeEventListener("filmclose", closeProject);
    host.removeEventListener("filmselect", selectProject);
    host.removeEventListener("filmstep", stepProject);
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", updatePlayback);
    el.removeEventListener("webglcontextlost", onLost);
    el.removeEventListener("webglcontextrestored", onRestored);
    host.removeEventListener("pointerdown", down);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    host.removeEventListener("click", click);
    host.removeEventListener("wheel", wheel);
    host.removeEventListener("pointerenter", enter);
    host.removeEventListener("pointerleave", leave);
    textures.forEach((t) => gl.deleteTexture(t));
    gl.deleteVertexArray(vao);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}
