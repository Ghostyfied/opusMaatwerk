<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '../data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container inner">
      <div>
        <p class="name">{{ site.name }}</p>
        <p>{{ site.tagline }} · {{ site.city }} en omgeving</p>
      </div>
      <nav class="links" aria-label="Footermenu">
        <RouterLink to="/projecten">Projecten</RouterLink>
        <RouterLink to="/werkwijze">Werkwijze en voorwaarden</RouterLink>
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
      </nav>
      <p class="legal">© {{ year }} {{ site.name }} · KvK {{ site.kvk }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--line);
  font-size: 0.95rem;
  color: var(--muted);
}

.inner {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1.5rem 3rem;
  padding-block: 2.5rem;
}

.name {
  font-family: var(--font-display);
  font-size: 1.2rem;
  color: var(--navy);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  align-items: start;
}

.links a {
  text-decoration: none;
}

.links a:hover {
  color: var(--navy);
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

.legal {
  grid-column: 1 / -1;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
  font-size: 0.875rem;
}

@media (max-width: 760px) {
  .inner {
    grid-template-columns: 1fr;
  }

  .links {
    flex-direction: column;
  }
}
</style>
