<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { usePageMeta } from '../composables/usePageMeta'

usePageMeta({
  title: 'Pagina niet gevonden | Opus Maatwerk',
  description: 'Deze pagina bestaat niet (meer).',
  path: '/404',
  noindex: true,
})
</script>

<template>
  <div class="container">
    <header class="page-head">
      <span class="eyebrow">404</span>
      <h1>Deze pagina past nergens</h1>
      <p>De pagina die je zoekt bestaat niet (meer). Misschien vind je het hier:</p>
      <div class="actions">
        <RouterLink to="/" class="btn btn--primary">Naar home</RouterLink>
        <RouterLink to="/projecten" class="btn btn--ghost">Bekijk projecten</RouterLink>
      </div>
    </header>
  </div>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}
</style>
