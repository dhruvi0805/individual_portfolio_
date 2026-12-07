---
title: "DopaMenu | Dhruvi Malusare"
layout: false
description: "An activity vending machine that turns preferences into a shortlist and links every receipt to its source."
---

<script setup>
import PortfolioCaseStudy from '../.vitepress/theme/PortfolioCaseStudy.vue'
import { withBase } from 'vitepress'

defineProps({ embedded: Boolean })
const asset = (name) => withBase('/images/dopamenu/' + name)
const image = (name) => asset(name + '.webp')
const study = {
  id: 'dopamenu',
  title: 'DopaMenu',
  category: 'Interaction design and retrieval',
  deck: 'An activity vending machine for finding something to do around NJIT, with a receipt that shows why each pick fits.',
  meta: [
    { label: 'Contributor', value: 'Dhruvi Malusare' },
    { label: 'Project', value: 'IS 373 · Individual project' },
    { label: 'Focus', value: 'Interaction, retrieval and evaluation' },
  ],
  demo: { href: 'https://dopamenu.dhruvi.live/', label: 'View hosted demo' },
  film: [
    { src: image('01-mood'), width: 894, height: 692, alt: 'Mood step with an optional free-text field and preset mood choices.', caption: 'Set preferences' },
    { src: image('05-stocked-machine'), width: 894, height: 692, alt: 'Stocked activity vending machine with packages on shelves and a touchscreen preview.', caption: 'Browse the machine' },
    { src: image('07-activity-receipt'), width: 444, height: 739, alt: 'Activity receipt for Make a tiny zine, with an estimate and an expandable source link.', caption: 'Check the receipt' },
  ],
  problem: {
    heading: 'Turn “I have 45 minutes” into something worth doing.',
    text: 'Mood is open-ended, while time, budget, and distance are practical limits. I turned a question-and-answer retrieval demo into a guided experience that gives people a shortlist and lets them make the final choice.',
    steps: [
      { title: 'Set limits', text: 'Describe a mood or select presets, then choose time, budget, and a one-way distance from NJIT’s Newark campus.' },
      { title: 'Pick a package', text: 'Browse and sort the stocked shelf. Creative, 45 minutes, Free, and Anywhere can surface Make a tiny zine.' },
      { title: 'Read the receipt', text: 'Review the activity, duration, estimated cost, and why it fits. Open the cited record for the underlying evidence.' },
    ],
  },
  design: {
    heading: 'Make the recommendation traceable.',
    text: 'The receipt links the fun of dispensing a package to a concrete activity. The backend first filters by time, budget, and distance, then ranks eligible records. After a selection, the model explains the match from the selected source. Structured catalog fields supply the duration, price estimate, and source link.',
    evidence: { src: image('07-activity-receipt'), width: 444, height: 739, alt: 'DopaMenu receipt listing Make a tiny zine, 45 minutes, a zero-dollar estimate, and source ACT-32.', caption: 'Source-backed activity receipt · demo only' },
    supportingLabel: 'See the remaining preference screens, activity details, source and mobile view',
    links: [
      { href: image('02-time'), label: 'Time step' },
      { href: image('03-budget'), label: 'Budget step' },
      { href: image('04-distance'), label: 'Distance step' },
      { href: image('06-activity-details'), label: 'Activity details' },
      { href: image('08-source-record'), label: 'Catalog record ACT-32' },
      { href: image('09-mobile'), label: 'Mobile mood step' },
    ],
  },
  contribution: {
    heading: 'Test the evidence behind the suggestion.',
    paragraphs: [
      'I designed and built the interaction, frontend, and retrieval flow, and evaluated the original question-and-answer demo. In the archived hosted check, all nine assertions passed. The paper-collage card ranked first and the answer cited its stored 30-minute duration and zero-dollar cost.',
      'The peer-review paraphrase put the same card first across all three retrieval methods. A separate keyword query tied, and an unsupported request returned no citation. These are targeted checks. The hosted assignment check used the small original catalog, while the vending-machine captures show the expanded local prototype.',
    ],
    links: [
      { href: asset('hosted-check.json'), label: 'Archived hosted check' },
      { href: asset('peer-review-check.json'), label: 'Peer-review retrieval check' },
      { href: 'https://github.com/dhruvi0805/IS373_individual_RAG#readme', label: 'Project documentation and source' },
    ],
  },
}
</script>

<PortfolioCaseStudy :study="study" :embedded="embedded" />
