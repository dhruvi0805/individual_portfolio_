---
title: "Bench & Bolt | Dhruvi Malusare"
layout: false
description: "How a two-role bike repair prototype connects rider intake, the shop queue, and completed-job earnings."
---

<script setup>
import PortfolioCaseStudy from '../.vitepress/theme/PortfolioCaseStudy.vue'
import { withBase } from 'vitepress'

defineProps({ embedded: Boolean })
const image = (name) => withBase('/images/bench-and-bolt/' + name + '.webp')
const study = {
  id: 'bench',
  title: 'Bench & Bolt',
  category: 'Systems design',
  deck: 'A bike repair tracker that connects rider intake, the shop queue, and completed-job earnings.',
  meta: [
    { label: 'Contributor', value: 'Dhruvi Malusare' },
    { label: 'Timeline', value: 'Nov–Dec 2026' },
    { label: 'Project', value: 'IS218 · Two-role prototype' },
  ],
  demo: { href: 'https://apink634.github.io/is218-bench-bolt/', label: 'View project demo' },
  film: [
    { src: image('customer-intake'), width: 920, height: 1600, alt: 'Rider intake form with repair options and a running total.', caption: 'Riders choose services and see a running estimate.' },
    { src: image('employee-dashboard-preview'), width: 1095, height: 565, alt: 'Staff repair queue with status tabs and actions for each job.', caption: 'Staff sort requests by status and start jobs from the queue.' },
    { src: image('customer-complete'), width: 925, height: 287, alt: 'Rider request history showing the repair marked Complete.', caption: 'The rider sees when the repair is marked complete.' },
  ],
  problem: {
    heading: 'One queue for the shop. A clear status for the rider.',
    text: 'In the simulated brief, shop coordinator Maya Chen needed one place to manage repair inquiries. The team started with staff-only intake, then expanded the prototype to cover rider self-service, the shop queue, and completed-job earnings.',
    steps: [
      { title: 'Requested', text: 'Riders choose services, see the price update, and receive a six-digit tracking number. They can edit while the status is Requested.' },
      { title: 'In Progress', text: 'Staff work the oldest jobs first. Starting a repair locks rider edits.' },
      { title: 'Complete', text: 'Staff confirm completion, optionally attach a photo, and close the job. The rider’s status and shop earnings update.' },
    ],
  },
  design: {
    heading: 'Make a repair easier to scan.',
    text: 'I grouped repair details, payment, photos, and status history so staff can find related information together. On mobile the groups stack in the same order. After completion, the action area disappears.',
    evidence: { src: image('employee-grouped-details-preview'), width: 1040, height: 1190, alt: 'Staff request detail grouped into customer and payment, repair information, pictures, and status history.', caption: 'Staff see repair details, photos, and status history in one place.' },
    supportingLabel: 'Earlier, mobile, completion, and earnings views',
    supportingFigures: [
      { src: image('employee-request-preview'), width: 1090, height: 715, alt: 'Earlier staff request screen showing repair fields and status actions.', caption: 'The earlier detail view shows the request fields before they were grouped.' },
      { src: image('employee-grouped-details-mobile'), width: 366, height: 1576, alt: 'Staff request detail on mobile with stacked field groups.', caption: 'On mobile, repair details, photos, and status history stack in the same order.' },
      { src: image('completion-confirmation'), width: 460, height: 303, alt: 'Repair completion confirmation with an optional photo upload.', caption: 'Staff confirm completion and can add an optional repair photo.' },
      { src: image('earnings-preview'), width: 1091, height: 889, alt: 'Earnings overview with completed-job totals and charts.', caption: 'The earnings view summarizes completed repairs using demo data.' },
    ],
  },
  contribution: {
    heading: 'From inquiry rules to a working prototype.',
    paragraphs: [
      'I documented the inquiry rules, built the employee dashboard and repair workflow, implemented the earnings overview, refined the detail screens, and ran final verification. Anya and Shree were my teammates on the shared project, which includes rider intake and sign-in.',
      'The recorded workflow test follows a cash repair from intake to completion, checks the rider edit lock, and verifies the completed job appears in earnings. The prototype stores demo data in the browser and simulates notifications.',
    ],
    links: [
      { href: 'https://github.com/apink634/is218-bench-bolt/pull/15', label: 'Employee workflow changes' },
      { href: 'https://github.com/apink634/is218-bench-bolt/blob/54e5ae4/TEST-RESULTS.md', label: 'Verification log' },
      { href: 'https://github.com/apink634/is218-bench-bolt', label: 'Source repository' },
    ],
  },
}
</script>

<PortfolioCaseStudy :study="study" :embedded="embedded" />
