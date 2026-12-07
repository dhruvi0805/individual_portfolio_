<script setup lang="ts">
import ReelBackLink from './ReelBackLink.vue'

type Figure = { src: string; alt: string; caption: string; width: number; height: number }
type Link = { href: string; label: string }
type Study = {
  id: string
  title: string
  category: string
  deck: string
  meta: { label: string; value: string }[]
  demo: Link
  film: Figure[]
  problem: { heading: string; text: string; steps: { title: string; text: string }[] }
  design: { heading: string; text: string; evidence: Figure; supportingLabel: string; supportingFigures: Figure[] }
  contribution: { heading: string; paragraphs: string[]; links: Link[] }
}
defineProps<{ study: Study; embedded?: boolean }>()
</script>

<template>
  <div class="dm-portfolio bench-study">
    <a v-if="!embedded" class="dm-skip" href="#main-content">Skip to content</a>
    <header v-if="!embedded" class="bench-header">
      <a class="bench-monogram" href="../portfolio.html#top" aria-label="Dhruvi Malusare, portfolio home">d.</a>
      <nav class="bench-nav" aria-label="Portfolio navigation">
        <a class="bench-projects" href="../portfolio.html#selected-work">Projects</a>
        <a href="../portfolio.html#resume-draft">Résumé</a>
        <a href="../portfolio.html#contact">Contact</a>
      </nav>
    </header>
    <component :is="embedded ? 'div' : 'main'" :id="embedded ? undefined : 'main-content'" :tabindex="embedded ? undefined : -1">
      <section class="bench-hero bench-wrap" :class="{ 'bench-inline-hero': embedded }" :aria-labelledby="study.id + '-title'">
        <div class="bench-hero-copy">
          <p class="bench-label">Case study / {{ study.category }}</p>
          <component :is="embedded ? 'h2' : 'h1'" :id="study.id + '-title'">{{ study.title }}</component>
          <p class="bench-deck">{{ study.deck }}</p>
          <dl class="bench-meta">
            <div v-for="item in study.meta" :key="item.label"><dt>{{ item.label }}</dt><dd>{{ item.value }}</dd></div>
          </dl>
          <a class="bench-cta" :href="study.demo.href">{{ study.demo.label }} <span aria-hidden="true">↗</span></a>
        </div>
        <div v-if="!embedded" class="bench-reel" aria-hidden="true"><span></span></div>
      </section>
      <div v-if="!embedded" class="bench-film" role="group" :aria-label="study.title + ' in three frames'">
        <figure v-for="frame in study.film" :key="frame.src">
          <img :src="frame.src" :width="frame.width" :height="frame.height" :alt="frame.alt">
          <figcaption>{{ frame.caption }}</figcaption>
        </figure>
      </div>
      <section class="bench-section bench-cream" :aria-labelledby="study.id + '-problem'">
        <p class="bench-label">The problem</p>
        <component :is="embedded ? 'h3' : 'h2'" :id="study.id + '-problem'">{{ study.problem.heading }}</component>
        <p>{{ study.problem.text }}</p>
        <ol class="bench-flow">
          <li v-for="step in study.problem.steps" :key="step.title"><strong>{{ step.title }}</strong><p>{{ step.text }}</p></li>
        </ol>
      </section>
      <section class="bench-section bench-wrap" :aria-labelledby="study.id + '-detail'">
        <div class="bench-detail">
          <div>
            <p class="bench-label">Design decision</p>
            <component :is="embedded ? 'h3' : 'h2'" :id="study.id + '-detail'">{{ study.design.heading }}</component>
            <p>{{ study.design.text }}</p>
          </div>
          <figure class="bench-evidence">
            <img :src="study.design.evidence.src" :width="study.design.evidence.width" :height="study.design.evidence.height" loading="lazy" :alt="study.design.evidence.alt">
            <figcaption>{{ study.design.evidence.caption }}</figcaption>
          </figure>
        </div>
        <details class="bench-more">
          <summary>{{ study.design.supportingLabel }}</summary>
          <div class="bench-supporting-figures">
            <figure v-for="figure in study.design.supportingFigures" :key="figure.src" class="bench-evidence">
              <img :src="figure.src" :width="figure.width" :height="figure.height" loading="lazy" :alt="figure.alt">
              <figcaption>{{ figure.caption }}</figcaption>
            </figure>
          </div>
        </details>
      </section>
      <section class="bench-section bench-cream" :aria-labelledby="study.id + '-contribution'">
        <p class="bench-label">Contribution and verification</p>
        <component :is="embedded ? 'h3' : 'h2'" :id="study.id + '-contribution'">{{ study.contribution.heading }}</component>
        <p v-for="paragraph in study.contribution.paragraphs" :key="paragraph">{{ paragraph }}</p>
        <ul class="bench-links"><li v-for="link in study.contribution.links" :key="link.href"><a :href="link.href">{{ link.label }}</a></li></ul>
      </section>
    </component>
    <footer v-if="!embedded" class="bench-footer bench-wrap"><ReelBackLink /></footer>
  </div>
</template>

<style scoped>
.bench-study {
  --bench-green: #10160b;
  --bench-cream: #f7f5f0;
  --bench-width: 1120px;
  background: var(--bench-green);
  color: var(--bench-cream);
}
.bench-wrap { width: min(calc(100% - clamp(36px, 10vw, 136px)), var(--bench-width)); margin-inline: auto; }
.bench-header { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 22px clamp(18px, 5vw, 68px); }
.bench-monogram { color: var(--dm-accent) !important; font-size: 2.3rem; font-weight: 900; line-height: 1; letter-spacing: -.12em; justify-self: start; }
.bench-nav { display: flex; padding: 3px; gap: 2px; border: 1px solid var(--dm-accent); border-radius: 100px; }
.bench-nav a { padding: 5px 13px; border-radius: 100px; white-space: nowrap; font-size: .875rem; font-weight: 650; }
.bench-nav .bench-projects,
.bench-cta { background: var(--dm-accent); color: var(--bench-green); }
.bench-study a:focus-visible { outline-color: var(--dm-accent); }
.bench-nav .bench-projects:focus-visible,
.bench-cta:focus-visible { outline-color: var(--bench-cream); }
.bench-hero { position: relative; isolation: isolate; display: grid; grid-template-columns: minmax(0, 1fr) minmax(160px, 27%); gap: 24px; align-items: center; padding-block: clamp(38px, 7vw, 94px) clamp(35px, 6vw, 78px); }
.bench-inline-hero { grid-template-columns: 1fr; }
.bench-label, .bench-meta dt, figcaption { color: var(--dm-accent); font: 600 .8rem/1.4 ui-monospace, monospace; }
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
  border: 3px solid var(--dm-accent);
  border-radius: 50%;
  transform: rotate(-17deg) skewX(-9deg);
  box-shadow: 6px 8px var(--bench-green), 7px 9px var(--dm-accent), 14px 18px var(--bench-green);
  background:
    radial-gradient(circle at 50% 22%, var(--dm-accent) 0 9%, transparent 9.5%),
    radial-gradient(circle at 78% 50%, var(--dm-accent) 0 9%, transparent 9.5%),
    radial-gradient(circle at 50% 78%, var(--dm-accent) 0 9%, transparent 9.5%),
    radial-gradient(circle at 22% 50%, var(--dm-accent) 0 9%, transparent 9.5%),
    radial-gradient(circle, var(--dm-accent) 0 11%, var(--bench-green) 11.5% 43%, var(--dm-accent) 43.5% 46%, var(--bench-green) 46.5%);
}
.bench-reel span { position: absolute; inset: 46%; border-radius: 50%; background: var(--dm-accent); }
.bench-film {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  padding: 25px max(18px, calc((100% - var(--bench-width)) / 2)) 23px;
  background:
    repeating-linear-gradient(90deg, transparent 0 12px, var(--dm-accent) 12px 20px, transparent 20px 27px) top 6px left / 100% 5px no-repeat,
    repeating-linear-gradient(90deg, transparent 0 12px, var(--dm-accent) 12px 20px, transparent 20px 27px) bottom 6px left / 100% 5px no-repeat,
    var(--bench-green);
}
.bench-film figure, .bench-evidence { margin: 0; }
.bench-film img { display: block; width: 100%; height: auto; aspect-ratio: 1.65; object-fit: cover; object-position: top; background: var(--bench-cream); }
.bench-film figure:nth-child(3) img { object-fit: contain; object-position: center; }
figcaption { margin-top: 7px; }
.bench-section { padding-block: clamp(34px, 6vw, 72px); border-bottom: 1px solid var(--dm-accent); }
.bench-section { --bench-section-heading: var(--dm-accent); }
.bench-cream {
  --bench-section-heading: var(--bench-green);
  background: var(--bench-cream);
  color: var(--bench-green);
  padding-inline: max(clamp(18px, 5vw, 68px), calc((100% - var(--bench-width)) / 2));
}
.bench-section :is(h2, h3, .bench-label, .bench-flow strong, .bench-more summary, figcaption) {
  color: var(--bench-section-heading);
}
.bench-cream a:focus-visible { outline-color: var(--bench-green); }
.bench-cream .bench-links a { text-decoration-color: var(--dm-accent); text-decoration-thickness: 2px; }
.bench-section :is(h2, h3) { max-width: 24ch; margin-block: 8px 14px; font-size: clamp(1.85rem, 4.5vw, 3.5rem); font-weight: 850; line-height: 1; letter-spacing: -.055em; }
.bench-section p { max-width: 65ch; margin-bottom: 12px; }
.bench-flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; padding: 0; list-style: none; margin-top: 26px; }
.bench-flow li { border-top: 2px solid var(--dm-accent); padding-top: 10px; }
.bench-flow strong { color: var(--dm-accent); }
.bench-flow p { margin-top: 6px; }
.bench-detail { display: grid; grid-template-columns: 1fr 1.15fr; gap: clamp(18px, 5vw, 65px); align-items: start; }
.bench-evidence img { display: block; width: 100%; height: auto; }
.bench-more { margin-top: 22px; }
.bench-supporting-figures {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr));
  align-items: start;
  gap: 24px;
  margin-top: 18px;
}
.bench-supporting-figures img {
  width: auto;
  max-width: 100%;
  max-height: 42rem;
  object-fit: contain;
}
.bench-more summary { cursor: pointer; width: fit-content; color: var(--dm-accent); }
.bench-links a, .bench-footer a { text-decoration: underline; text-underline-offset: 4px; }
.bench-links { display: flex; flex-wrap: wrap; gap: 10px 24px; list-style: none; padding: 0; margin-top: 12px; }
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
