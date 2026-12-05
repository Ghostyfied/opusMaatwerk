<script setup lang="ts">
import { steps } from '../data/process'
</script>

<template>
  <ol class="steps">
    <li v-for="(step, index) in steps" :key="step.title" v-reveal class="step">
      <span class="number">{{ index + 1 }}</span>
      <h3>{{ step.title }}</h3>
      <p>{{ step.text }}</p>
      <span v-if="step.free" class="badge">Kosteloos</span>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1.5rem;
  border-radius: var(--radius);
  background: var(--surface);
}

.number {
  font-family: var(--font-display);
  font-size: 2.4rem;
  line-height: 1;
  color: var(--wood);
}

h3 {
  margin-top: 1rem;
  font-size: 1.2rem;
}

p {
  margin-top: 0.5rem;
  font-size: 0.975rem;
  line-height: 1.55;
  color: var(--muted);
}

.badge {
  margin-top: 1rem;
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  background: var(--sage);
  font-size: 0.8rem;
  font-weight: 650;
  color: var(--navy);
}

@media (max-width: 1000px) {
  .steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .steps {
    grid-template-columns: 1fr;
  }

  .step {
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 1.1rem;
    padding: 1.25rem;
  }

  .number {
    grid-row: span 3;
    min-width: 1.6rem;
  }

  h3 {
    margin-top: 0;
  }

  .badge {
    justify-self: start;
    margin-top: 0.75rem;
  }
}
</style>
