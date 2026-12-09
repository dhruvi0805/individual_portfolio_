<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { FILM_BORDER_COLOR, FILM_BORDER_WIDTH, mountFilmReel } from './film-reel'
import { projects } from './projects'

const props = defineProps<{ skipEntrance: boolean; selected: number | null; cinematic: boolean }>()
const emit = defineEmits<{ entranceFinished: [animate: boolean]; projectSelected: [index: number] }>()
const fallbackBorder = FILM_BORDER_WIDTH + 'px solid ' + FILM_BORDER_COLOR

const band = ref<HTMLDivElement>()
const canvas = ref<HTMLCanvasElement>()
const fallback = ref<HTMLDivElement>()
const current = ref(0)
const ready = ref(false)
const interactive = ref(false)
const reducedMotion = ref(false)
const canvasSelection = ref(false)
const active = computed(() => projects[current.value])
let cleanup: (() => void) | undefined
let motion: MediaQueryList | undefined

function pauseBackdrop(layer: Element) {
  layer.querySelector('video')?.pause()
}

function revealVideo(event: Event) {
  if (event.currentTarget instanceof HTMLVideoElement) {
    event.currentTarget.classList.add('is-playing')
  }
}

function centerStaticFrame(index: number) {
  const track = fallback.value
  const frame = track?.children[index]
  if (!track || !frame) return
  const bounds = track.getBoundingClientRect()
  const rect = frame.getBoundingClientRect()
  track.scrollLeft += rect.left + rect.width / 2 - bounds.left - bounds.width / 2
  updateStaticCaption()
}

function stepProject(direction: number) {
  const handled = ready.value && band.value?.dispatchEvent(
    new CustomEvent('filmstep', { detail: direction, cancelable: true }),
  ) === false
  if (!handled) centerStaticFrame((current.value + direction + projects.length) % projects.length)
}

function selectProject(event: MouseEvent, index: number) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const handled = ready.value && band.value?.dispatchEvent(
    new CustomEvent('filmselect', { detail: index, cancelable: true }),
  ) === false
  if (!handled) {
    centerStaticFrame(index)
    emit('projectSelected', index)
  }
}

function openCenteredProject(event: KeyboardEvent) {
  if (!ready.value || props.selected !== null || event.repeat) return
  band.value?.dispatchEvent(new CustomEvent('filmselect', { detail: current.value, cancelable: true }))
}

watch(() => props.selected, (index, previous) => {
  if (index !== null) {
    centerStaticFrame(index)
    return
  }
  if (previous === null) return
  band.value?.dispatchEvent(new Event('filmclose'))
  canvasSelection.value = false
  const trigger = ready.value ? band.value : fallback.value?.querySelectorAll<HTMLElement>('.project-film-frame')[previous]
  trigger?.focus({ preventScroll: true })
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
  reducedMotion.value = motion?.matches ?? false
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
    () => props.cinematic && props.selected === null,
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
  <section class="project-film" :class="{ 'is-selected': selected !== null, 'is-cinematic': cinematic && selected === null }" aria-label="Featured projects">
    <div v-if="cinematic && selected === null" class="project-film-backdrop" aria-hidden="true">
      <Transition name="film-shot" mode="out-in" @before-leave="pauseBackdrop">
        <div :key="active.slug" class="project-film-shot">
          <img v-if="reducedMotion" :src="active.src" alt="">
          <video v-else :src="withBase(active.video)" autoplay loop muted playsinline @playing="revealVideo"></video>
        </div>
      </Transition>
    </div>
    <div ref="band" class="project-film-band" :class="{ 'is-ready': ready }" :tabindex="ready && selected === null ? 0 : undefined" :role="ready && selected === null ? 'button' : undefined" :aria-label="ready && selected === null ? 'Read the ' + active.title + ' case study' : undefined" @keydown.enter.self.prevent="openCenteredProject" @keydown.space.self.prevent="openCenteredProject" @filmrestore="restart">
      <canvas v-show="selected === null || canvasSelection" ref="canvas" aria-hidden="true"></canvas>
      <div v-if="!ready || (selected !== null && !canvasSelection)" ref="fallback" class="project-film-fallback" :style="{ border: fallbackBorder, '--dm-film-border-color': FILM_BORDER_COLOR }" @scroll.passive="updateStaticCaption">
        <component :is="interactive ? 'button' : 'a'" v-for="(project, index) in projects" :key="project.slug" :type="interactive ? 'button' : undefined" :href="interactive ? undefined : project.href" @click="selectProject($event, index)" :aria-label="'Read the ' + project.title + ' case study'" :aria-current="index === current ? 'true' : undefined" class="project-film-frame">
          <img v-if="project.src" :src="project.src" alt="">
          <span v-else :style="{ backgroundColor: project.color }">{{ project.title }}</span>
        </component>
      </div>
    </div>
    <div class="project-film-details">
      <div v-if="cinematic && selected === null" class="project-film-info">
        <button type="button" aria-label="Previous project" @click="stepProject(-1)">&lt;</button>
        <div :key="active.slug" class="project-film-caption is-cinematic">
          <strong>{{ active.title }}</strong>
          <span>{{ active.caption }}</span>
          <span class="project-film-description">{{ active.description }}</span>
          <a :href="active.playUrl" :aria-label="'Try it out: ' + active.title" class="project-film-play">Try it out</a>
        </div>
        <button type="button" aria-label="Next project" @click="stepProject(1)">&gt;</button>
      </div>
      <div v-else-if="selected === null" class="project-film-caption">
        <strong>{{ active.title }}</strong>
        <span>{{ active.caption }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.project-film { --dm-film-center: var(--dm-strip-center); position: absolute; inset: 0; min-width: 0; text-align: center; pointer-events: none; }
.project-film.is-cinematic {
  --dm-film-bottom: clamp(12px, 3svh, 38px);
  --dm-film-center: calc(100% - var(--dm-film-bottom) - var(--dm-half-strip));
}
.project-film-backdrop, .project-film-shot { position: absolute; inset: 0; overflow: hidden; }
.project-film-backdrop {
  background: var(--dm-hero-background);
  animation: film-backdrop-reveal 950ms ease both;
}
.project-film-backdrop::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 38%, transparent 8%, rgb(0 0 0 / 45%) 57%, #000 100%),
    linear-gradient(180deg, rgb(0 0 0 / 62%), transparent 29%, rgb(16 22 11 / 35%) 68%, var(--dm-hero-background));
}
.project-film-shot { filter: brightness(.64); }
.project-film-shot :is(video, img) { width: 100%; height: 100%; object-fit: cover; object-position: center 42%; }
.project-film-shot video { opacity: 0; transition: opacity 420ms ease; }
.project-film-shot video.is-playing { opacity: 1; }
.film-shot-enter-active { transition: opacity 400ms ease; }
.film-shot-leave-active { transition: opacity 200ms ease; }
.film-shot-enter-from, .film-shot-leave-to { opacity: 0; }
@keyframes film-backdrop-reveal { from { opacity: 0; } }
.project-film-band { position: absolute; z-index: 2; inset: calc(var(--dm-film-center) - var(--dm-half-strip)) 0 auto; isolation: isolate; height: var(--dm-strip-height); pointer-events: auto; }
.project-film-band[data-viewport-transition] { z-index: 3; }
.project-film-band { transition: top 560ms cubic-bezier(.2, .75, .25, 1), transform 560ms cubic-bezier(.2, .75, .25, 1); }
.is-selected .project-film-band {
  top: calc(var(--dm-strip-center) - var(--dm-half-strip) - clamp(20px, 4svh, 65px));
  transform: scale(1.28);
}
@media (prefers-reduced-motion: reduce) {
  .project-film-band { transition: none; }
  .project-film-backdrop, .project-film-caption.is-cinematic { animation: none; }
  .film-shot-enter-active, .film-shot-leave-active { transition: none; }
}
.project-film-band.is-ready { cursor: grab; touch-action: pan-y; user-select: none; }
.project-film-band[data-dragging].is-ready { cursor: grabbing; }
.project-film-band[data-over].is-ready:not([data-dragging]) { cursor: pointer; }
canvas { position: absolute; inset: 50% 0 auto; translate: 0 -50%; width: 100%; height: calc(var(--dm-strip-opening) * 1.9); opacity: 0; pointer-events: none; }
.is-ready canvas { opacity: 1; }
.is-ready canvas, .project-film-fallback { filter: drop-shadow(0 10px 11px rgb(35 27 18 / 14%)); }
.project-film-fallback { display: flex; position: relative; align-items: center; overflow-x: auto; height: 100%; scroll-snap-type: x mandatory; scrollbar-width: thin; }
.project-film-fallback::before, .project-film-fallback::after { content: ''; flex: 0 0 max(0px, calc((100% - var(--dm-strip-height) * .98) / 2)); }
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
.project-film-frame > span { display: grid; place-items: center; font-size: clamp(1.25rem, 3vw, 2rem); font-weight: 900; }
.project-film :is(.project-film-frame, button) { cursor: pointer; }
.project-film :is(.project-film-band, button):focus-visible { outline: 2px solid var(--dm-hero-text); }
.project-film :is(.project-film-band, .project-film-frame):focus-visible { outline-offset: -4px; }
.project-film:has(.project-film-backdrop) .project-film-frame[aria-current] > img { box-shadow: 0 0 0 1px var(--dm-hero-text), 0 0 18px rgb(215 218 128 / 24%); }
.project-film-details { position: absolute; z-index: 2; inset: calc(var(--dm-film-center) + var(--dm-half-strip) + clamp(26px, 4vh, 45px)) 0 auto; }
.project-film.is-cinematic .project-film-details {
  inset: 84px 0 calc(var(--dm-strip-height) + var(--dm-film-bottom) + 12px);
  display: grid;
  align-content: center;
  justify-items: center;
}
@media (prefers-reduced-motion: no-preference) {
  .dm-hero-revealing .project-film.is-cinematic .project-film-details {
    animation: film-backdrop-reveal 320ms 480ms ease both;
  }
}
.project-film-info {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 44px;
  align-items: center;
  width: min(100% - 16px, 610px);
}
.project-film-caption { display: grid; gap: 4px; margin-inline: 16px; }
.project-film-caption strong { font-size: clamp(1.25rem, 2.1vw, 1.9rem); line-height: 1.2; letter-spacing: -.04em; }
.project-film-caption > span { font-size: .9rem; color: inherit; }
.project-film-caption.is-cinematic { margin-inline: 0; animation: film-backdrop-reveal 320ms ease both; }
.project-film-caption .project-film-description { max-width: 52ch; margin: 3px auto 0; line-height: 1.35; }
.project-film-info button { min-height: 44px; font-size: 1.5rem; opacity: .8; pointer-events: auto; }
.project-film-info button:is(:hover, :focus-visible) { opacity: 1; }
.project-film-info button:hover { text-shadow: 0 0 10px currentColor; }
.project-film-caption .project-film-play {
  justify-self: center;
  margin-top: 8px;
  padding: 8px 18px;
  border-radius: 100px;
  color: var(--dm-hero-background);
  background: var(--dm-hero-text);
  font-size: .9rem;
  font-weight: 750;
  text-decoration: none;
  pointer-events: auto;
}
.project-film-play:hover { box-shadow: 0 0 16px rgb(215 218 128 / 35%); }
</style>
