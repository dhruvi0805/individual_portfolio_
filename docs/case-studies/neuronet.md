---
title: "NeuroNet | Dhruvi Malusare"
layout: false
description: "An interactive brain map and a five-question pattern-recognition prototype with immediate feedback."
---

<script setup>
import PortfolioCaseStudy from '../.vitepress/theme/PortfolioCaseStudy.vue'
import { withBase } from 'vitepress'

defineProps({ embedded: Boolean })
const image = (name) => withBase('/images/neuronet/' + name + '.webp')
const study = {
  id: 'neuronet',
  title: 'NeuroNet',
  category: 'Interaction design',
  deck: 'An interactive brain map and a short practice game for exploring how learners read their progress.',
  meta: [
    { label: 'Contributor', value: 'Dhruvi Malusare' },
    { label: 'Project', value: 'IS218 · Playable prototype' },
    { label: 'Focus', value: 'Feedback and progress' },
  ],
  demo: { href: 'https://dhruvi0805.github.io/IS218_Game/play/', label: 'Play NeuroNet' },
  film: [
    { src: image('brain-skills-map'), width: 1440, height: 1000, alt: 'Interactive brain model with regions linked to skills.', caption: 'The brain map links regions to skills.' },
    { src: image('pattern-recognition'), width: 1440, height: 1000, alt: 'Pattern Recognition question with a visual sequence and answer choices.', caption: 'Players choose the next item in a visual sequence.' },
    { src: image('pattern-results'), width: 1440, height: 1000, alt: 'Results screen summarizing the five-question practice session.', caption: 'The results screen summarizes the five-question session.' },
  ],
  problem: {
    heading: 'Make progress easy to read in a short practice session.',
    text: 'NeuroNet explores how introductory college students choose a skill, practice it, and see what they learned. I built a five-question Pattern Recognition activity that gives players immediate feedback and a result they can revisit.',
    steps: [
      { title: 'Explore', text: 'The Brain Skills Map organizes activities by region. Selecting the limbic system reveals Memory.' },
      { title: 'Practice', text: 'Pattern Recognition is playable. The other categories preview the broader concept.' },
      { title: 'Review', text: 'After each choice, the game explains the rule. The results summarize the session, and the browser demo saves scores locally.' },
    ],
  },
  design: {
    heading: 'Explain the pattern while it is still on screen.',
    text: 'I kept the practice short and revealed the rule after each choice. Players can compare their reasoning with the explanation before moving on. The map tutorial helps orient players before they choose a skill.',
    evidence: { src: image('pattern-recognition'), width: 1440, height: 1000, alt: 'The playable Pattern Recognition interface used during a five-question practice session.', caption: 'Players choose the next item in a visual sequence.' },
    supportingLabel: 'Map tutorial and session results',
    supportingFigures: [
      { src: image('map-tutorial'), width: 1440, height: 1000, alt: 'Tutorial overlay explaining how to navigate the brain map.', caption: 'The map tutorial introduces controls for exploring brain regions.' },
      { src: image('brain-skills-map'), width: 1440, height: 1000, alt: 'Brain Skills Map with a 3D brain model and skill navigation.', caption: 'The Brain Skills Map connects brain regions to skills players can explore.' },
      { src: image('pattern-results'), width: 1440, height: 1000, alt: 'Results screen at the end of a Pattern Recognition session.', caption: 'The results screen summarizes performance after five questions.' },
    ],
  },
  contribution: {
    heading: 'From a skills map to a playable activity.',
    paragraphs: [
      'I built the Pattern Recognition prototype to explore the relationship between immediate feedback and visible progress. The project notebook documents the game, research methods, and planned evaluation.',
      'The GitHub Pages build saves progress in the current browser. A separate local Flask version supports accounts, private attempt history, and server-side scoring with SQLite.',
    ],
    links: [
      { href: 'https://dhruvi0805.github.io/IS218_Game/', label: 'Project research notebook' },
      { href: 'https://github.com/dhruvi0805/IS218_Game', label: 'Source repository' },
    ],
  },
}
</script>

<PortfolioCaseStudy :study="study" :embedded="embedded" />
