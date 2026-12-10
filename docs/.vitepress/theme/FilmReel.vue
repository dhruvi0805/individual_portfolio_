<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import neuroImage from '../../case-studies/neuronet-brain.webp'
import benchImage from '../../case-studies/bench-and-bolt-logo.webp'
import dopaImage from '../../case-studies/dopamenu.webp'
import cheatSheetImage from '../../case-studies/cheatsheet/home-dark.png'
import { FILM_BORDER_COLOR, FILM_BORDER_WIDTH, mountFilmReel } from './film-reel'

const props = defineProps<{ skipEntrance: boolean; selected: number | null }>()
const emit = defineEmits<{ entranceFinished: [animate: boolean]; projectSelected: [index: number] }>()
const fallbackBorder = FILM_BORDER_WIDTH + 'px solid ' + FILM_BORDER_COLOR

const projects = [
  { title: 'NeuroNet', caption: 'Interaction design · Playable prototype', slug: 'neuronet', src: neuroImage, color: '#30234c' },
  { title: 'Bench & Bolt', caption: 'Systems design · Bike repair inquiry workflow', slug: 'bench-and-bolt', src: benchImage, color: '#201C19' },
  { title: 'DopaMenu', caption: 'Activity discovery · Vending machine interface', slug: 'dopamenu', src: dopaImage, color: '#DFE5D9' },
  { title: 'Cheat Sheet', caption: 'AI product design · Course reference', slug: 'cheatsheet', src: cheatSheetImage, color: '#0f141a', contain: true },
].map((project) => ({
  ...project,
  href: './case-studies/' + project.slug + '.html',
}))

const band = ref<HTMLDivElement>()
const canvas = ref<HTMLCanvasElement>()
const fallback = ref<HTMLDivElement>()
const current = ref(0)
const ready = ref(false)
const interactive = ref(false)
const canvasSelection = ref(false)
const controls = ref<HTMLDivElement>()
const active = computed(() => projects[current.value])
let cleanup: (() => void) | undefined
let motion: MediaQueryList | undefined


function selectProject(event: MouseEvent, index: number) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const handled = ready.value && band.value?.dispatchEvent(
    new CustomEvent('filmselect', { detail: index, cancelable: true }),
  ) === false
  if (!handled) emit('projectSelected', index)
}

watch(() => props.selected, (index, previous) => {
  if (index !== null) {
    const track = fallback.value
    const frame = track?.children[index] as HTMLElement | undefined
    if (track && frame) track.scrollLeft = frame.offsetLeft + (frame.offsetWidth - track.clientWidth) / 2
    return
  }
  if (previous === null) return
  band.value?.dispatchEvent(new Event('filmclose'))
  canvasSelection.value = false
  controls.value?.querySelectorAll<HTMLElement>('button, a')[previous]?.focus({ preventScroll: true })
}, { flush: 'post' })

function updateStaticCaption() {
  const track = fallback.value
  if (!track) return
  const bounds = track.getBoundingClientRect()
  const center = bounds.left + bounds.width / 2
  let distance = Infinity
  Array.from(track.children).forEach((frame, index) => {
    const rect = frame.getBoundingClientRect()
    const offset = Math.abs(rect.left + rect.width / 2 - center)
    if (offset >= distance) return
    distance = offset
    current.value = index
  })
}

let staticResize: ResizeObserver | undefined
watch(fallback, (track) => {
  staticResize?.disconnect()
  if (!track) return
  staticResize = new ResizeObserver(updateStaticCaption)
  staticResize.observe(track)
  updateStaticCaption()
}, { flush: 'post' })

function start() {
  cleanup?.()
  cleanup = undefined
  ready.value = false
  updateStaticCaption()
  if (!band.value || !canvas.value || motion?.matches) {
    emit('entranceFinished', false)
    return
  }
  cleanup = mountFilmReel(
    band.value, canvas.value, projects,
    (index) => { current.value = index },
    (value) => {
      if (value) current.value = 0
      ready.value = value
      if (!value) canvasSelection.value = false
      if (!value) emit('entranceFinished', false)
    },
    () => props.skipEntrance,
    () => emit('entranceFinished', true),
    (index) => {
      canvasSelection.value = true
      emit('projectSelected', index)
    },
  )
  if (!cleanup) emit('entranceFinished', false)
}

const restart = () => start()

onMounted(() => {
  interactive.value = true
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  motion.addEventListener('change', restart)
  start()
})
onUnmounted(() => {
  staticResize?.disconnect()
  motion?.removeEventListener('change', restart)
  cleanup?.()
})
</script>

<template>
  <section class="project-film" :class="{ 'is-selected': selected !== null }" aria-label="Featured projects">
    <div ref="band" class="project-film-band" :class="{ 'is-ready': ready }" @filmrestore="restart">
      <canvas v-show="selected === null || canvasSelection" ref="canvas" aria-hidden="true"></canvas>
      <div v-if="!ready || (selected !== null && !canvasSelection)" ref="fallback" class="project-film-fallback" :style="{ border: fallbackBorder, '--dm-film-border-color': FILM_BORDER_COLOR }" @scroll.passive="updateStaticCaption">
        <component :is="interactive ? 'button' : 'a'" v-for="(project, index) in projects" :key="project.slug" :type="interactive ? 'button' : undefined" :href="interactive ? undefined : project.href" @click="selectProject($event, index)" :aria-label="'Read the ' + project.title + ' case study'" class="project-film-frame" :class="{ 'is-contained': project.contain }" :style="{ '--frame-matte': project.color }">
          <img v-if="project.src" :src="project.src" alt="">
          <span v-else :style="{ backgroundColor: project.color }">{{ project.title }}</span>
        </component>
      </div>
    </div>
    <div class="project-film-details">
      <div v-show="selected === null" class="project-film-caption">
        <strong>{{ active.title }}</strong>
        <span>{{ active.caption }}</span>
      </div>
      <div ref="controls" class="project-film-controls">
        <component :is="interactive ? 'button' : 'a'" v-for="(project, index) in projects" :key="project.slug" :type="interactive ? 'button' : undefined" :href="interactive ? undefined : project.href" @click="selectProject($event, index)">{{ project.title }} <span aria-hidden="true">↗</span></component>
      </div>
    </div>
  </section>
</template>

<style scoped>
.project-film { position: absolute; inset: 0; min-width: 0; text-align: center; pointer-events: none; }
.project-film-band { position: absolute; inset: calc(var(--dm-strip-center) - var(--dm-half-strip)) 0 auto; isolation: isolate; height: var(--dm-strip-height); pointer-events: auto; }
.project-film-band[data-viewport-transition] { z-index: 3; }
.project-film-band { transition: top 560ms cubic-bezier(.2, .75, .25, 1), transform 560ms cubic-bezier(.2, .75, .25, 1); }
.is-selected .project-film-band {
  top: calc(var(--dm-strip-center) - var(--dm-half-strip) - clamp(20px, 4svh, 65px));
  transform: scale(1.28);
}
@media (prefers-reduced-motion: reduce) {
  .project-film-band { transition: none; }
}
.project-film-band.is-ready { cursor: grab; touch-action: pan-y; user-select: none; }
.project-film-band[data-dragging].is-ready { cursor: grabbing; }
.project-film-band[data-over].is-ready:not([data-dragging]) { cursor: pointer; }
canvas { position: absolute; inset: 50% 0 auto; translate: 0 -50%; width: 100%; height: calc(var(--dm-strip-opening) * 1.9); opacity: 0; pointer-events: none; }
.is-ready canvas { opacity: 1; }
.is-ready canvas, .project-film-fallback { filter: drop-shadow(0 10px 11px rgb(35 27 18 / 14%)); }
.project-film-fallback { display: flex; position: relative; align-items: center; justify-content: safe center; overflow-x: auto; height: 100%; scroll-snap-type: x proximity; scrollbar-width: thin; }
.project-film-frame {
  flex: 0 0 calc(var(--dm-strip-height) * .98);
  height: 100%;
  align-content: center;
  scroll-snap-align: center;
  display: grid;
  padding: 22px 9px;
  background:
    repeating-linear-gradient(90deg, transparent 0 9px, var(--dm-hero-background) 9px 16px, transparent 16px 25px) top 7px left / 100% 6px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 9px, var(--dm-hero-background) 9px 16px, transparent 16px 25px) bottom 7px left / 100% 6px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 8px, var(--dm-film-border-color) 8px 17px, transparent 17px 25px) top 6px left / 100% 8px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 8px, var(--dm-film-border-color) 8px 17px, transparent 17px 25px) bottom 6px left / 100% 8px no-repeat,
    var(--dm-hero-background);
  text-decoration: none;
}
.project-film-frame > * { width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 3px; }
.project-film-frame.is-contained > img { object-fit: contain; background: var(--frame-matte); }
.project-film-frame > span { display: grid; place-items: center; font-size: clamp(1.25rem, 3vw, 2rem); font-weight: 900; }
.project-film :is(.project-film-frame, .project-film-controls button) { cursor: pointer; }
.project-film :is(.project-film-frame, .project-film-controls button):focus-visible { outline: 2px solid var(--dm-hero-text); }
.project-film-frame:focus-visible { outline-offset: -4px; }
.project-film-details { position: absolute; inset: calc(var(--dm-strip-center) + var(--dm-half-strip) + clamp(26px, 4vh, 45px)) 0 auto; }
.project-film-caption { display: grid; gap: 4px; margin-inline: 16px; }
.project-film-caption strong { font-size: clamp(1.25rem, 2.1vw, 1.9rem); line-height: 1.2; letter-spacing: -.04em; }
.project-film-caption > span { font-size: .9rem; color: inherit; }
.project-film-controls { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 12px; margin: 12px 12px 0; pointer-events: auto; font-size: .84rem; }
.is-selected .project-film-details {
  inset: 70px 0 auto;
  z-index: 4;
}
.is-selected .project-film-controls:not(:focus-within) {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.is-selected .project-film-controls:focus-within {
  width: fit-content;
  margin-inline: auto;
  background: var(--dm-hero-background);
  border-radius: 16px;
}
.project-film-controls :is(a, button) { padding: 5px; font-weight: 650; text-decoration: underline; text-underline-offset: 4px; }
</style>
