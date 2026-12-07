---
title: "DopaMenu | Dhruvi Malusare"
layout: false
description: A vending machine interface for discovering activities.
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
    <header class="dm-hero">
      <div>
        <p class="dm-meta">Activity discovery · Vending machine interface</p>
        <component :is="props.embedded ? 'h2' : 'h1'">DopaMenu</component>
      </div>
    </header>
    <section class="dm-section" aria-labelledby="dopamenu-interface">
      <h2 id="dopamenu-interface">The interface</h2>
      <p>DopaMenu presents activity ideas as items in a vending machine. The shelves mix free and paid options, with a preview panel for the selected activity and a control to edit preferences.</p>
      <figure>
        <img src="./dopamenu.webp" width="1117" height="811" alt="DopaMenu activity vending machine with three shelves of ideas and a preview for Mystery-object interviews.">
        <figcaption>The activity shelf, price labels, and selected item preview.</figcaption>
      </figure>
    </section>
  </component>
  <footer v-if="!props.embedded" class="dm-section"><ReelBackLink /></footer>
</div>
