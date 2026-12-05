<script setup lang="ts">
import { computed, ref } from 'vue'
import ProjectGrid from '../components/ProjectGrid.vue'
import { usePageMeta } from '../composables/usePageMeta'
import { categoryLabels, projects, type Category } from '../data/projects'

usePageMeta({
  title: 'Projecten | Opus Maatwerk',
  description:
    'Foto’s van timmerwerk op maat door Opus Maatwerk: kasten, trappen en radiatorombouwen voor binnen, en schuren, overkappingen, terrassen en hekken voor buiten.',
  path: '/projecten',
})

type Filter = 'alles' | Category

const filter = ref<Filter>('alles')

const filters = computed(() => [
  { value: 'alles' as Filter, label: 'Alles', count: projects.length },
  ...(Object.keys(categoryLabels) as Category[]).map((category) => ({
    value: category as Filter,
    label: categoryLabels[category],
    count: projects.filter((project) => project.category === category).length,
  })),
])

const visible = computed(() =>
  filter.value === 'alles' ? projects : projects.filter((project) => project.category === filter.value),
)
</script>

<template>
  <div class="container">
    <header class="page-head">
      <span class="eyebrow">Projecten</span>
      <h1>Gemaakt op maat</h1>
      <p>Een selectie van klussen voor binnen en buiten. Klik op een project voor meer foto’s en toelichting.</p>
    </header>

    <div class="filters" role="group" aria-label="Filter op soort project">
      <button
        v-for="option in filters"
        :key="option.value"
        type="button"
        class="chip"
        :aria-pressed="filter === option.value"
        @click="filter = option.value"
      >
        {{ option.label }}
        <span class="count">{{ option.count }}</span>
      </button>
    </div>

    <div class="results">
      <ProjectGrid :key="filter" :projects="visible" />
    </div>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 1.1rem;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.chip:hover {
  border-color: var(--navy);
}

.chip[aria-pressed='true'] {
  border-color: var(--navy);
  background: var(--navy);
  color: #fff;
}

.count {
  font-size: 0.85rem;
  font-weight: 500;
  opacity: 0.7;
  font-variant-numeric: tabular-nums;
}

.results {
  padding-block: clamp(1.75rem, 4vw, 2.5rem) clamp(3rem, 7vw, 5rem);
}
</style>
