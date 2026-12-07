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
    { src: image('01-mood'), width: 894, height: 692, alt: 'Mood step with an optional free-text field and preset mood choices.', caption: 'An optional mood question starts the preference flow.' },
    { src: image('05-stocked-machine'), width: 894, height: 692, alt: 'Stocked activity vending machine with packages on shelves and a touchscreen preview.', caption: 'The shelf shows activities that match the chosen limits.' },
    { src: image('07-activity-receipt'), width: 444, height: 739, alt: 'Activity receipt for Make a tiny zine, with an estimate and an expandable source link.', caption: 'The receipt explains the match and cites the catalog record.' },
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
    supportingLabel: 'Preference screens, activity details, source, and mobile view',
    supportingFigures: [
      { src: image('02-time'), width: 894, height: 692, alt: 'Time step with 45 minutes selected.', caption: 'Time limits the shortlist to activities that fit the available window.' },
      { src: image('03-budget'), width: 894, height: 692, alt: 'Budget step with Free selected.', caption: 'The budget step filters options by the maximum estimated cost.' },
      { src: image('04-distance'), width: 894, height: 692, alt: 'Distance step set to Anywhere.', caption: 'The distance step sets a one-way radius from NJIT’s Newark campus.' },
      { src: image('06-activity-details'), width: 896, height: 694, alt: 'Make a tiny zine details dialog showing time, cost, and a dispense button.', caption: 'Opening a package reveals the activity and its estimated time and cost before selection.' },
      { src: image('08-source-record'), width: 930, height: 458, alt: 'Catalog entry ACT-32 listing the zine activity, price, time, and traits.', caption: 'Catalog record ACT-32 is the source linked from the zine receipt.' },
      { src: image('09-mobile'), width: 835, height: 1168, alt: 'Mobile mood step with a text field and preset buttons.', caption: 'The mobile view keeps the same mood controls in a narrower layout.' },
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
