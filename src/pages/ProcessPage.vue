<script setup lang="ts">
import { usePageMeta } from '../composables/usePageMeta'
import { rates, steps, terms } from '../data/process'

usePageMeta({
  title: 'Werkwijze en tarieven | Opus Maatwerk',
  description:
    'Zo werkt Opus Maatwerk: van oriënterend gesprek tot oplevering. Uurtarief € 55 excl. btw, het eerste gesprek en de inschatting zijn kosteloos, één jaar garantie.',
  path: '/werkwijze',
})

const firstPaidStep = steps.findIndex((step) => !step.free)
</script>

<template>
  <div class="container">
    <header class="page-head">
      <span class="eyebrow">Werkwijze en tarieven</span>
      <h1>Helder vooraf, geen verrassingen achteraf</h1>
      <p>Afhankelijk van de aard van de klus zal ik in overleg de volgende stappen zetten, of juist overslaan.</p>
    </header>

    <div class="layout">
      <ol class="timeline">
        <template v-for="(step, index) in steps" :key="step.title">
          <li v-if="index === firstPaidStep" class="divider">
            <span>Tot hier zijn er geen kosten. Vanaf de volgende stappen reken ik mijn uurtarief.</span>
          </li>
          <li class="step" :class="{ 'is-free': step.free }">
            <span class="dot">{{ index + 1 }}</span>
            <div>
              <h2>{{ step.title }}</h2>
              <p>{{ step.text }}</p>
            </div>
          </li>
        </template>
      </ol>

      <aside class="rates" aria-labelledby="rates-title">
        <h2 id="rates-title">Tarieven in het kort</h2>
        <dl>
          <div v-for="rate in rates" :key="rate.label">
            <dt>{{ rate.label }}</dt>
            <dd>
              <strong>{{ rate.value }}</strong>
              <span v-if="rate.note">{{ rate.note }}</span>
            </dd>
          </div>
        </dl>
      </aside>
    </div>
  </div>

  <section class="section section--surface" aria-labelledby="quality-title">
    <div class="container quality">
      <div>
        <span class="eyebrow">Garantie en kwaliteit</span>
        <h2 id="quality-title">Tevreden klanten zijn mijn keurmerk</h2>
      </div>
      <div class="quality-text">
        <p>
          Na de uitvoering heb je een jaar garantie. Ik hecht aan tevreden klanten, en als er iets niet naar wens is
          dan hoor ik het graag. Dan bekijken we samen wat er aan gedaan kan worden. Ik ben goed verzekerd voor het
          geval er iets mis mocht gaan en ik schade veroorzaak.
        </p>
        <p>
          Ik werk niet met kwaliteitslabels van brancheorganisaties. De reden is dat het in mijn ogen niets zegt:
          iedereen die een verzekering afsluit, zich registreert bij de KvK en er genoeg voor betaalt, kan zo’n
          label krijgen. Mijn kwaliteitslabel is mijn eigen klantenkring en de goede reviews.
        </p>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="terms-title">
    <div class="container terms">
      <span class="eyebrow">Kleine lettertjes, groot gedrukt</span>
      <h2 id="terms-title">Algemene voorwaarden</h2>
      <ol>
        <li v-for="term in terms" :key="term">{{ term }}</li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  align-items: start;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: clamp(1rem, 3vw, 2rem) clamp(3.5rem, 8vw, 6rem);
}

.timeline {
  position: relative;
  display: grid;
  gap: 2rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 1.35rem;
  top: 1.5rem;
  bottom: 1.5rem;
  width: 2px;
  background: var(--line);
}

.step {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1.25rem;
  align-items: start;
}

.dot {
  display: grid;
  place-items: center;
  width: 2.8rem;
  height: 2.8rem;
  border-radius: 999px;
  background: var(--navy);
  font-family: var(--font-display);
  font-size: 1.15rem;
  color: #fff;
  box-shadow: 0 0 0 6px var(--paper);
}

.step.is-free .dot {
  background: var(--surface);
  color: var(--navy);
  box-shadow:
    inset 0 0 0 2px var(--navy),
    0 0 0 6px var(--paper);
}

.step h2 {
  padding-top: 0.45rem;
  font-size: 1.4rem;
}

.step p {
  margin-top: 0.35rem;
  color: var(--muted);
}

.divider {
  position: relative;
  padding-left: 4.05rem;
}

.divider span {
  display: inline-block;
  padding: 0.6rem 1rem;
  border-radius: var(--radius-s);
  background: var(--sage);
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--navy);
}

.rates {
  position: sticky;
  top: calc(var(--header-height) + 1.5rem);
  padding: clamp(1.5rem, 3vw, 2.25rem);
  border-radius: var(--radius-l);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.rates h2 {
  font-size: 1.5rem;
}

.rates dl {
  margin: 1.25rem 0 0;
}

.rates dl > div {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  padding-block: 0.9rem;
  border-top: 1px solid var(--line);
}

.rates dt {
  color: var(--muted);
}

.rates dd {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin: 0;
  text-align: right;
}

.rates dd strong {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 550;
  color: var(--navy);
}

.rates dd span {
  max-width: 12rem;
  font-size: 0.85rem;
  line-height: 1.35;
  color: var(--muted);
}

.quality {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(1.5rem, 6vw, 5rem);
}

.quality-text {
  display: grid;
  gap: 1.25rem;
}

.terms {
  max-width: calc(48rem + 2 * var(--gutter));
}

.terms ol {
  display: grid;
  gap: 1.1rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
  counter-reset: term;
}

.terms li {
  position: relative;
  padding-left: 2.75rem;
  counter-increment: term;
}

.terms li::before {
  content: counter(term);
  position: absolute;
  left: 0;
  top: 0.1rem;
  display: grid;
  place-items: center;
  width: 1.8rem;
  height: 1.8rem;
  border-radius: 999px;
  background: var(--paper-dim);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--navy);
}

@media (max-width: 900px) {
  .layout,
  .quality {
    grid-template-columns: 1fr;
  }

  .rates {
    position: static;
  }
}
</style>
