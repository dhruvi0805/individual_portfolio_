---
title: "Cheat Sheet | Dhruvi Malusare"
layout: false
description: "An AI-assisted IS373 course reference with source citations and visible review status."
---

<script setup>
import PortfolioCaseStudy from '../.vitepress/theme/PortfolioCaseStudy.vue'
import darkHome from './cheatsheet/home-dark.png'
import answer from './cheatsheet/answer-and-sources.png'
import navigation from './cheatsheet/navigation.png'
import lightHome from './cheatsheet/home-light.png'

defineProps({ embedded: Boolean })

const answerFigure = {
  src: answer, width: 1892, height: 905,
  alt: 'Pull request answer labeled AI-written and unreviewed, with a numbered citation and the cited course passage in the Sources panel.',
  caption: 'The answer, its review status, and the supporting passage are visible together.',
}

const darkHero = {
  src: darkHome, width: 1908, height: 907,
  alt: 'Dark-mode home with sample questions and Meaning and Exact words search controls.',
  caption: 'Start with a course question or a suggested prompt.',
}

const study = {
  id: 'cheatsheet',
  title: 'Cheat Sheet',
  category: 'AI product design and information architecture',
  deck: 'An AI-assisted reference that helps IS373 students find technical guidance and verify it against course material.',
  meta: [
    { label: 'Team', value: 'Dhruvi Malusare, Ann Carlos, and Bridget McTiernan' },
    { label: 'Project', value: 'NJIT IS373 · Fall 2026' },
    { label: 'My focus', value: 'AI drafting and search evaluation design' },
  ],
  demo: { label: 'Try Now', href: 'https://cheatsheet.bmctiernan.com/', newTab: true },
  caseStudy: { label: 'Read case study', href: '/case-studies/cheatsheet.html' },
  heroImage: darkHero,
  film: [
    darkHero,
    answerFigure,
    { src: navigation, width: 633, height: 912, alt: 'Navigation drawer with recent questions, Commands, Glossary, search help, trust help, and reviewer sign-in.', caption: 'Browse reference categories and revisit earlier questions.' },
  ],
  problem: {
    heading: 'Find course guidance in the middle of an assignment.',
    text: 'IS373 materials were spread across Canvas, course websites, and GitHub repositories. The team audited five course resources and identified recurring commands and terms. One scenario guided the search design. A student might ask how to save changes with a message before they know to search for git commit -m.',
    steps: [
      { title: 'Search by meaning', text: 'Describe the task in everyday language when the command or term is unfamiliar.' },
      { title: 'Search by exact words', text: 'Look up a known term or command using the wording from the course.' },
      { title: 'Browse the reference', text: 'Command entries were designed to explain usage, while glossary entries define terms and connect related concepts.' },
    ],
  },
  design: {
    heading: 'Put the course passage beside the answer.',
    text: 'For a pull request question, the interface shows a short answer with a numbered citation, an AI review-status label, and the passage from the course survival guide. Students can inspect the source before acting on the explanation.',
    evidence: answerFigure,
    supportingLabel: 'Light theme',
    supportingFigures: [
      { src: lightHome, width: 1896, height: 882, alt: 'Light-mode home with the same sample questions and search controls.', caption: 'Light mode keeps the same question-first layout.' },
    ],
  },
  contribution: {
    heading: 'Design the path from course material to a reviewed entry.',
    paragraphs: [
      'I owned the design of the AI drafting workflow. I defined the structure of command and glossary drafts and how reviewers would check the explanation, usage, and attribution against the original material. The proposed workflow lets reviewers edit, approve, or reject drafts before approved entries are published.',
      'I helped define search checks for keyword and vector retrieval. They ask whether a relevant entry appears in the first three results and whether an unsupported query returns a no-match response. The project notes record the drafting implementation and evaluation tests as planned work.',
      'The captured interface shows search controls, navigation, and a cited answer. The project taught me to design for relevance and verification separately so students can find a useful result and see whether it is supported.',
    ],
    links: [],
  },
}
</script>

<PortfolioCaseStudy :study="study" :embedded="embedded" />
