---
title: "NeuroNet | Dhruvi Malusare"
layout: false
description: How Dhruvi Malusare built the playable pattern-recognition prototype for NeuroNet.
---

<script setup>
import ReelBackLink from '../.vitepress/theme/ReelBackLink.vue'
const props = defineProps({ embedded: Boolean })
</script>

<div class="dm-portfolio dm-case-study">
  <a v-if="!props.embedded" class="dm-skip" href="#main-content">Skip to content</a>
  <header v-if="!props.embedded" class="dm-header">
    <a class="dm-logo" href="../portfolio.html#top" aria-label="Dhruvi Malusare, portfolio home">d.</a>
    <nav class="dm-nav" aria-label="Portfolio navigation">
      <a href="../portfolio.html#selected-work">Selected Work</a>
      <a href="../portfolio.html#resume-draft">Résumé</a>
      <a href="../portfolio.html#contact">Contact</a>
    </nav>
  </header>
  <component :is="props.embedded ? 'div' : 'main'" :id="props.embedded ? undefined : 'main-content'" :tabindex="props.embedded ? undefined : -1">
    <header class="dm-hero dm-hero-with-banner">
      <div>
        <p class="dm-meta">Interaction design · Playable prototype</p>
        <component :is="props.embedded ? 'h2' : 'h1'">NeuroNet</component>
      </div>
      <div class="dm-case-banner">
        <img class="dm-polaroid-image" src="./neuronet-brain.webp" width="1916" height="832" alt="NeuroNet Brain Skills Map showing a color-coded brain with Memory selected in the limbic system.">
      </div>
    </header>
    <section class="dm-section" aria-labelledby="case-section-1">
      <h2 id="case-section-1">What I built</h2>
      <p>I built a five-question pattern-recognition game to explore how immediate feedback and visible progress can support a short practice session. After each answer, players see the rule behind the pattern. The prototype saves scores in the current browser so players can come back to their results.</p>
    </section>
    <section class="dm-section" aria-labelledby="case-section-2">
      <h2 id="case-section-2">Design decision</h2>
      <p>I made Pattern Recognition the playable category and marked the other categories as unavailable. The menu shows the broader concept while giving players a clear route into the interaction they can try today. Revealing the rule after each answer gives players a chance to compare their reasoning with the intended pattern.</p>
    </section>
    <section class="dm-section" aria-labelledby="case-section-3">
      <h2 id="case-section-3">Prototype artifact</h2>
      <p>The Brain Skills Map organizes activities by brain region. In the preview above, selecting the limbic system reveals Memory.</p>
      <p><a class="dm-artifact-link" href="https://dhruvi0805.github.io/IS218_Game/play/">Play NeuroNet</a></p>
    </section>
  </component>
  <footer v-if="!props.embedded" class="dm-section"><ReelBackLink /></footer>
</div>
