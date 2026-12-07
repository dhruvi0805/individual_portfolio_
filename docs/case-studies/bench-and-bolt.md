---
title: "Bench & Bolt | Dhruvi Malusare"
layout: false
description: "How a two-role bike repair prototype connects rider intake, the shop queue, and completed-job earnings."
---

<script setup>
import ReelBackLink from '../.vitepress/theme/ReelBackLink.vue'
import { withBase } from 'vitepress'

const completionConfirmation = withBase('/images/bench-and-bolt/completion-confirmation.webp')
const customerComplete = withBase('/images/bench-and-bolt/customer-complete.webp')
const customerIntake = withBase('/images/bench-and-bolt/customer-intake.webp')
const earningsPreview = withBase('/images/bench-and-bolt/earnings-preview.webp')
const employeeDashboard = withBase('/images/bench-and-bolt/employee-dashboard-preview.webp')
const mobileDetails = withBase('/images/bench-and-bolt/employee-grouped-details-mobile.webp')
const groupedDetails = withBase('/images/bench-and-bolt/employee-grouped-details-preview.webp')
const earlierDetails = withBase('/images/bench-and-bolt/employee-request-preview.webp')
const props = defineProps({ embedded: Boolean })
</script>

<div class="dm-portfolio bench-study">
  <a v-if="!props.embedded" class="dm-skip" href="#main-content">Skip to content</a>
  <header v-if="!props.embedded" class="bench-header">
    <a class="bench-monogram" href="../portfolio.html#top" aria-label="Dhruvi Malusare, portfolio home">d.</a>
    <nav class="bench-nav" aria-label="Portfolio navigation">
      <a class="bench-projects" href="../portfolio.html#selected-work">Projects</a>
      <a href="../portfolio.html#resume-draft">Résumé</a>
      <a href="../portfolio.html#contact">Contact</a>
    </nav>
  </header>
  <component :is="props.embedded ? 'div' : 'main'" :id="props.embedded ? undefined : 'main-content'" :tabindex="props.embedded ? undefined : -1">
    <section class="bench-hero bench-wrap" :class="{ 'bench-inline-hero': props.embedded }" aria-labelledby="bench-title">
      <div class="bench-hero-copy">
        <p class="bench-label">Case study / Systems design</p>
        <component :is="props.embedded ? 'h2' : 'h1'" id="bench-title">Bench &amp; Bolt</component>
        <p class="bench-deck">A bike repair tracker that connects rider intake, the shop queue, and completed-job earnings.</p>
        <dl class="bench-meta">
          <div><dt>Contributor</dt><dd>Dhruvi Malusare</dd></div>
          <div><dt>Timeline</dt><dd>Nov–Dec 2026</dd></div>
          <div><dt>Project</dt><dd>IS218 · Two-role prototype</dd></div>
        </dl>
        <a class="bench-cta" href="https://apink634.github.io/is218-bench-bolt/">View project demo <span aria-hidden="true">↗</span></a>
      </div>
      <div v-if="!props.embedded" class="bench-reel" aria-hidden="true"><span></span></div>
    </section>
    <div v-if="!props.embedded" class="bench-film" aria-label="Three views of the repair workflow">
      <figure>
        <a :href="customerIntake"><img :src="customerIntake" width="920" height="1600" alt="Rider intake form with repair options and a running total."></a>
        <figcaption>Rider intake</figcaption>
      </figure>
      <figure>
        <a :href="employeeDashboard"><img :src="employeeDashboard" width="1095" height="565" alt="Staff repair queue with status tabs and actions for each job."></a>
        <figcaption>Shop queue</figcaption>
      </figure>
      <figure>
        <a :href="customerComplete"><img :src="customerComplete" width="925" height="287" alt="Rider request history showing the repair marked Complete."></a>
        <figcaption>Completed repair</figcaption>
      </figure>
    </div>
    <section class="bench-section bench-cream" aria-labelledby="bench-problem">
      <p class="bench-label">The problem</p>
      <h2 id="bench-problem">One queue for the shop. A clear status for the rider.</h2>
      <p>In the simulated brief, shop coordinator Maya Chen needed one place to manage repair inquiries. The team started with staff-only intake, then expanded the prototype to cover rider self-service, the shop queue, and completed-job earnings.</p>
      <ol class="bench-flow">
        <li><strong>Requested</strong><p>Riders choose services, see the price update, and receive a six-digit tracking number. They can edit while the status is Requested.</p></li>
        <li><strong>In Progress</strong><p>Staff work the oldest jobs first. Starting a repair locks rider edits.</p></li>
        <li><strong>Complete</strong><p>Staff confirm completion, optionally attach a photo, and close the job. The rider’s status and shop earnings update.</p></li>
      </ol>
    </section>
    <section class="bench-section bench-wrap" aria-labelledby="bench-detail">
      <div class="bench-detail">
        <div>
          <p class="bench-label">Design decision</p>
          <h2 id="bench-detail">Make a repair easier to scan.</h2>
          <p>I grouped repair details, payment, photos, and status history so staff can find related information together. On mobile the groups stack in the same order. After completion, the action area disappears.</p>
        </div>
        <figure class="bench-evidence">
          <a :href="groupedDetails"><img :src="groupedDetails" width="1040" height="1190" loading="lazy" alt="Staff request detail grouped into customer and payment, repair information, pictures, and status history."></a>
          <figcaption>Grouped request detail · open the full capture</figcaption>
        </figure>
      </div>
      <details class="bench-more">
        <summary>Compare the earlier, mobile, and completion views</summary>
        <ul>
          <li><a :href="earlierDetails">Earlier detail view</a></li>
          <li><a :href="mobileDetails">Grouped mobile detail</a></li>
          <li><a :href="completionConfirmation">Completion confirmation</a></li>
        </ul>
      </details>
    </section>
    <section class="bench-section bench-cream" aria-labelledby="bench-contribution">
      <p class="bench-label">Contribution and verification</p>
      <h2 id="bench-contribution">From inquiry rules to a working prototype.</h2>
      <p>I documented the inquiry rules, built the employee dashboard and repair workflow, implemented the earnings overview, refined the detail screens, and ran final verification. Anya and Shree were my teammates on the shared project, which includes rider intake and sign-in.</p>
      <p>The recorded workflow test follows a cash repair from intake to completion, checks the rider edit lock, and verifies the completed job appears in earnings. The prototype stores demo data in the browser and simulates notifications.</p>
      <ul class="bench-links">
        <li><a :href="earningsPreview">Earnings screen · demo data</a></li>
        <li><a href="https://github.com/apink634/is218-bench-bolt/pull/15">Employee workflow changes</a></li>
        <li><a href="https://github.com/apink634/is218-bench-bolt/blob/54e5ae4/TEST-RESULTS.md">Verification log</a></li>
        <li><a href="https://github.com/apink634/is218-bench-bolt">Source repository</a></li>
      </ul>
    </section>
  </component>
  <footer v-if="!props.embedded" class="bench-footer bench-wrap"><ReelBackLink /></footer>
</div>

<style scoped>
.bench-study {
  --bench-green: #10160b;
  --bench-yellow: #d7da80;
  --bench-light-green: #a8bd78;
  --bench-cream: #f7f5f0;
  --bench-width: 1120px;
  background: var(--bench-green);
  color: var(--bench-cream);
}
.bench-wrap { width: min(calc(100% - clamp(36px, 10vw, 136px)), var(--bench-width)); margin-inline: auto; }
.bench-header { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 22px clamp(18px, 5vw, 68px); }
.bench-monogram { color: var(--bench-yellow) !important; font-size: 2.3rem; font-weight: 900; line-height: 1; letter-spacing: -.12em; justify-self: start; }
.bench-nav { display: flex; padding: 3px; gap: 2px; border: 1px solid var(--bench-yellow); border-radius: 100px; }
.bench-nav a { padding: 5px 13px; border-radius: 100px; white-space: nowrap; font-size: .875rem; font-weight: 650; }
.bench-nav .bench-projects,
.bench-cta { background: var(--bench-yellow); color: var(--bench-green); }
.bench-study a:focus-visible { outline-color: var(--bench-yellow); }
.bench-nav .bench-projects:focus-visible,
.bench-cta:focus-visible { outline-color: var(--bench-cream); }
.bench-hero { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1fr) minmax(160px, 27%); gap: 24px; align-items: center; padding-block: clamp(38px, 7vw, 94px) clamp(35px, 6vw, 78px); }
.bench-inline-hero { grid-template-columns: 1fr; }
.bench-label, .bench-meta dt, figcaption { color: var(--bench-yellow); font: 600 .8rem/1.4 ui-monospace, monospace; }
.bench-label, .bench-meta dt { letter-spacing: .075em; text-transform: uppercase; }
.bench-hero :is(h1, h2) { margin-block: 8px 16px; font-size: clamp(3.2rem, 9vw, 8rem); font-weight: 900; line-height: .9; letter-spacing: -.07em; word-spacing: .07em; }
.bench-deck { max-width: 35ch; font-size: clamp(1.05rem, 2vw, 1.42rem); line-height: 1.4; }
.bench-meta { display: flex; flex-wrap: wrap; gap: 12px 30px; margin-block: 22px; }
.bench-meta dd { margin: 3px 0 0; font-size: .9rem; }
.bench-cta { display: inline-flex; align-items: center; gap: 10px; padding: 8px 15px; border-radius: 100px; font-size: .9rem; font-weight: 750; }
.bench-reel {
  width: min(100%, 245px);
  aspect-ratio: 1;
  position: relative;
  justify-self: center;
  border: 3px solid var(--bench-yellow);
  border-radius: 50%;
  transform: rotate(-17deg) skewX(-9deg);
  box-shadow: 6px 8px var(--bench-green), 7px 9px var(--bench-light-green), 14px 18px var(--bench-green);
  background:
    radial-gradient(circle at 50% 22%, var(--bench-light-green) 0 9%, transparent 9.5%),
    radial-gradient(circle at 78% 50%, var(--bench-light-green) 0 9%, transparent 9.5%),
    radial-gradient(circle at 50% 78%, var(--bench-light-green) 0 9%, transparent 9.5%),
    radial-gradient(circle at 22% 50%, var(--bench-light-green) 0 9%, transparent 9.5%),
    radial-gradient(circle, var(--bench-yellow) 0 11%, var(--bench-green) 11.5% 43%, var(--bench-light-green) 43.5% 46%, var(--bench-green) 46.5%);
}
.bench-reel span { position: absolute; inset: 46%; border-radius: 50%; background: var(--bench-light-green); }
.bench-film {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  padding: 25px max(18px, calc((100% - var(--bench-width)) / 2)) 23px;
  background:
    repeating-linear-gradient(90deg, transparent 0 12px, var(--bench-yellow) 12px 20px, transparent 20px 27px) top 6px left / 100% 5px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 12px, var(--bench-yellow) 12px 20px, transparent 20px 27px) bottom 6px left / 100% 5px no-repeat,
    var(--bench-green);
}
.bench-film figure, .bench-evidence { margin: 0; }
.bench-film a, .bench-evidence a { display: block; }
.bench-film img { display: block; width: 100%; height: auto; aspect-ratio: 1.65; object-fit: cover; object-position: top; background: var(--bench-cream); }
.bench-film figure:nth-child(3) img { object-fit: contain; object-position: center; }
figcaption { margin-top: 7px; }
.bench-section { padding-block: clamp(34px, 6vw, 72px); border-bottom: 1px solid var(--bench-yellow); }
.bench-section { --bench-section-heading: var(--bench-light-green); }
.bench-cream {
  --bench-section-heading: var(--bench-green);
  background: var(--bench-cream);
  color: var(--bench-green);
  padding-inline: max(clamp(18px, 5vw, 68px), calc((100% - var(--bench-width)) / 2));
}
.bench-section :is(h2, .bench-label, .bench-flow strong, .bench-more summary, figcaption) {
  color: var(--bench-section-heading);
}
.bench-cream a:focus-visible { outline-color: var(--bench-green); }
.bench-cream .bench-links a { text-decoration-color: var(--bench-light-green); text-decoration-thickness: 2px; }
.bench-section h2 { max-width: 24ch; margin-block: 8px 14px; font-size: clamp(1.85rem, 4.5vw, 3.5rem); font-weight: 850; line-height: 1; letter-spacing: -.055em; }
.bench-section p { max-width: 65ch; margin-bottom: 12px; }
.bench-flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; padding: 0; list-style: none; margin-top: 26px; }
.bench-flow li { border-top: 2px solid var(--bench-light-green); padding-top: 10px; }
.bench-flow strong { color: var(--bench-yellow); }
.bench-flow p { margin-top: 6px; }
.bench-detail { display: grid; grid-template-columns: 1fr 1.15fr; gap: clamp(18px, 5vw, 65px); align-items: start; }
.bench-evidence img { display: block; width: 100%; height: auto; }
.bench-more { margin-top: 22px; }
.bench-more summary { cursor: pointer; width: fit-content; color: var(--bench-yellow); }
.bench-more a, .bench-links a, .bench-footer a { text-decoration: underline; text-underline-offset: 4px; }
.bench-more ul, .bench-links { display: flex; flex-wrap: wrap; gap: 10px 24px; list-style: none; padding: 0; margin-top: 12px; }
.bench-footer { padding-block: 28px; }
@media (max-width: 650px) {
  .bench-header { grid-template-columns: 1fr auto; }
  .bench-nav a { padding-inline: 9px; }
  .bench-hero, .bench-detail, .bench-flow { grid-template-columns: 1fr; }
  .bench-reel { display: none; }
  .bench-film { gap: 8px; }
  .bench-film figcaption { font-size: .72rem; }
}
</style>
