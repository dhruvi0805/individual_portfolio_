---
title: Dhruvi Malusare | Portfolio
layout: false
description: AI product design and UX work by Dhruvi Malusare.
---

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import FilmReel from './.vitepress/theme/FilmReel.vue'
import NeuroNet from './case-studies/neuronet.md'
import BenchAndBolt from './case-studies/bench-and-bolt.md'
import DopaMenu from './case-studies/dopamenu.md'

const caseStudies = [NeuroNet, BenchAndBolt, DopaMenu]
const selectedProject = ref(null)
const backToReel = ref(null)

async function openProject(index) {
  finishEntrance(false)
  selectedProject.value = index
  await nextTick()
  const button = backToReel.value
  if (!button) return
  button.focus({ preventScroll: true })
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const animations = hero.value?.getAnimations() ?? []
  await Promise.allSettled(animations.map(animation => animation.finished))
  if (backToReel.value !== button) return
  const cardTop = button.getBoundingClientRect().top + window.scrollY
  window.scrollTo({
    top: Math.max(0, cardTop - window.innerHeight * 0.29),
    behavior: reduced ? 'instant' : 'smooth',
  })
}

function closeProject() {
  if (selectedProject.value === null) return
  selectedProject.value = null
  window.scrollTo({ top: 0, behavior: 'instant' })
}

async function returnHome(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const logo = event.currentTarget
  closeProject()
  await nextTick()
  logo.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: 'instant' })
}

const entrance = ref('opening')
const activeSection = ref('selected-work')
const nav = ref(null)
const hero = ref(null)
const name = ref(null)
const brand = ref(null)
const navOverHero = ref(true)
let stopTracking

onMounted(() => {
  const resume = document.getElementById('resume-draft')
  const contact = document.getElementById('contact')
  const darkSections = [hero.value, document.getElementById('selected-work'), contact]
  let frame = 0

  function update() {
    frame = 0
    const viewport = document.documentElement
    const navBounds = nav.value.getBoundingClientRect()
    const navCenter = navBounds.top + navBounds.height / 2
    navOverHero.value = darkSections.some(section => {
      const bounds = section.getBoundingClientRect()
      return bounds.top <= navCenter && navCenter < bounds.bottom
    })
    const threshold = Math.max(96, navBounds.bottom + 24)
    const atBottom = window.scrollY > 0 && window.scrollY + viewport.clientHeight >= viewport.scrollHeight - 2
    if (contact.getBoundingClientRect().top <= threshold || atBottom) activeSection.value = 'contact'
    else if (resume.getBoundingClientRect().top <= threshold) activeSection.value = 'resume-draft'
    else activeSection.value = 'selected-work'
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  const events = ['scroll', 'resize', 'hashchange', 'popstate', 'pageshow']
  events.forEach(event => window.addEventListener(event, scheduleUpdate, { passive: true }))
  scheduleUpdate()
  stopTracking = () => {
    cancelAnimationFrame(frame)
    events.forEach(event => window.removeEventListener(event, scheduleUpdate))
  }
})
onUnmounted(() => stopTracking?.())
function finishEntrance(animate) {
  if (!animate) entrance.value = 'revealed'
  else if (entrance.value === 'opening') entrance.value = 'settling'
}
function revealBackdrop() {
  if (entrance.value !== 'settling') return
  const from = name.value.getBoundingClientRect()
  const to = brand.value.getBoundingClientRect()
  const style = name.value.style
  style.setProperty('--dm-name-x', to.left - from.left + 'px')
  style.setProperty('--dm-name-y', to.top - from.top + 'px')
  style.setProperty('--dm-name-scale', to.width / from.width)
  entrance.value = 'revealing'
}
function revealOnKeyboardFocus(event) {
  if (entrance.value === 'opening' && event.target instanceof HTMLElement && event.target.matches(':focus-visible')) {
    finishEntrance(false)
  }
}
</script>

<div class="dm-portfolio dm-film-portfolio" :class="`dm-hero-${entrance}`" id="top" @focusin="revealOnKeyboardFocus">
  <a class="dm-skip" href="#main-content">Skip to content</a>
  <header class="dm-header" @animationend.self="revealBackdrop">
    <a class="dm-logo" href="#top" @click="returnHome" aria-label="Dhruvi Malusare, back to top"><span ref="brand" class="dm-brand">Dhruvi Malusare</span><span class="dm-brand-initial" aria-hidden="true">d.</span></a>
    <nav ref="nav" class="dm-nav" :class="{ 'dm-nav-over-hero': navOverHero }" aria-label="Portfolio navigation">
      <a href="#selected-work" :aria-current="activeSection === 'selected-work' ? 'location' : undefined">Projects</a>
      <a href="#resume-draft" :aria-current="activeSection === 'resume-draft' ? 'location' : undefined">Résumé</a>
      <a href="#contact" :aria-current="activeSection === 'contact' ? 'location' : undefined">Contact</a>
    </nav>
  </header>
  <main id="main-content" tabindex="-1" :class="{ 'dm-project-open': selectedProject !== null }" @keydown.esc="closeProject">
    <section ref="hero" class="dm-hero dm-hero-film" aria-labelledby="dm-name">
      <div class="dm-intro">
        <div class="dm-intro-copy">
          <h1 id="dm-name" ref="name" @animationend.self="entrance = 'revealed'">Dhruvi Malusare</h1>
          <p>AI Product Designer · UX</p>
        </div>
      </div>
      <FilmReel :skip-entrance="entrance !== 'opening'" :cinematic="entrance === 'revealing' || entrance === 'revealed'" :selected="selectedProject" @entrance-finished="finishEntrance" @project-selected="openProject" />
    </section>
    <section v-if="selectedProject !== null" class="dm-project-card" aria-label="Selected case study">
      <button ref="backToReel" type="button" class="dm-reel-back" @click="closeProject">← Back to reel</button>
      <component :is="caseStudies[selectedProject]" :key="selectedProject" embedded />
    </section>
    <section class="dm-section" id="about-me" aria-labelledby="dm-about">
      <h2 id="dm-about">About Me</h2>
      <div class="dm-resume-grid">
        <div>
          <h3>NJIT</h3>
          <p>Major: Human Computer Interaction<br>Minor: Business</p>
        </div>
        <div>
          <p>I use UX research to understand how people work, then design and test AI-enabled products and workflows.</p>
          <p>Systems design and operations analysis help me map how work gets done, find bottlenecks, and design tools around the decisions people need to make.</p>
          <p>When I design with AI, I want people to understand why a suggestion appeared and decide whether it works for them. In DopaMenu, I designed an activity receipt that explains why a pick fits and links to the catalog record behind it. That project shaped how I think about making AI recommendations easy to check before acting on them.</p>
        </div>
      </div>
    </section>
    <section class="dm-section dm-section-dark" id="selected-work" aria-labelledby="dm-projects">
      <h2 id="dm-projects">Selected work</h2>
      <div class="dm-projects">
        <article class="dm-project">
          <img class="dm-project-image" src="./case-studies/neuronet-brain.webp" alt="" loading="lazy">
          <div class="dm-project-body"><h3>NeuroNet</h3><p class="dm-meta">Interaction design · Playable prototype</p><p>A five-question pattern game I built to explore immediate feedback and visible progress. Players see the rule after answering, and scores are saved in the current browser.</p><a href="./case-studies/neuronet.html">Read the NeuroNet case study</a> · <a href="https://dhruvi0805.github.io/IS218_Game/play/" target="_blank" rel="noopener" aria-label="Play NeuroNet (opens in a new tab)">Play NeuroNet ↗</a></div>
        </article>
        <article class="dm-project">
          <img class="dm-project-image" src="./case-studies/bench-and-bolt-logo.webp" alt="" loading="lazy">
          <div class="dm-project-body"><h3>Bench &amp; Bolt</h3><p class="dm-meta">Systems design · Working prototype</p><p>A bike repair tracker that connects rider intake, the shop queue, and completed-job earnings. I defined the inquiry rules and built the staff workflow and earnings overview.</p><a href="./case-studies/bench-and-bolt.html">Read the Bench &amp; Bolt case study</a> · <a href="https://github.com/apink634/is218-bench-bolt/pull/4">View my contribution ↗</a></div>
        </article>
        <article class="dm-project">
          <img class="dm-project-image" src="./case-studies/dopamenu.webp" alt="" loading="lazy">
          <div class="dm-project-body"><h3>DopaMenu</h3><p class="dm-meta">AI product design · Activity discovery</p><p>An AI-enabled vending machine that turns preferences into an activity shortlist. Each receipt explains why the pick fits and links to the catalog record behind it.</p><a href="./case-studies/dopamenu.html">Read the DopaMenu case study</a></div>
        </article>
      </div>
    </section>
    <section class="dm-section dm-resume" id="resume-draft" aria-labelledby="dm-resume">
      <div class="dm-resume-heading">
        <h2 id="dm-resume">Résumé</h2>
        <a class="dm-cta dm-resume-download" href="https://drive.google.com/file/d/10_pHhxFBIbTQ-n1xCYGfh-hUyLZqMB74/view?usp=sharing">Download Full Resume <span aria-hidden="true">↗</span></a>
      </div>
      <div class="dm-resume-grid">
        <div><h3>Education</h3><p><strong>New Jersey Institute of Technology</strong><br>B.S. Human–Computer Interaction, minor in Business<br>Expected May 2027 · GPA 3.97/4.00</p><h3>Skills</h3><p>UX research, usability testing, Figma, requirements gathering, workflow automation, Power BI, Excel, SQL, and Python.</p></div>
        <div><h3>Experience</h3><ul>
          <li><strong>Conduent · Strategic Operations Intern</strong><br>Built Power BI dashboards and automated audit reporting with Excel, Office Scripts, and Power Automate.</li>
          <li><strong>Uplifty AI · UI/UX &amp; Product Management Intern</strong><br>Analyzed usability data, contributing to a 20% lift in adoption intent. Automated data entry, saving two hours daily.</li>
          <li><strong>NJIT · New Student Orientation Lead Team</strong><br>Led 40 orientation leaders and supported 1,800+ students.</li>
        </ul></div>
      </div>
    </section>
    <section class="dm-section dm-section-dark dm-contact" id="contact" aria-labelledby="dm-contact">
      <h2 id="dm-contact">Let's talk<span aria-hidden="true">.</span></h2>
      <p>I’m based in Newark, NJ, and interested in AI product design and UX roles that involve complex workflows.</p>
      <div class="dm-contact-links"><a href="https://www.linkedin.com/in/dhruvi-malusare/">Message me on LinkedIn ↗</a><a href="https://github.com/dhruvi0805">GitHub ↗</a></div>
    </section>
  </main>
</div>
