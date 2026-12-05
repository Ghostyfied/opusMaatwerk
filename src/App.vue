<script setup lang="ts">
import { RouterView } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import ContactBand from './components/ContactBand.vue'
</script>

<template>
  <a class="skip-link" href="#main">Naar de inhoud</a>
  <SiteHeader />
  <main id="main">
    <RouterView />
  </main>
  <ContactBand />
  <SiteFooter />
</template>

<style scoped>
.skip-link {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 100;
  padding: 0.6rem 1rem;
  border-radius: var(--radius-s);
  background: var(--navy);
  color: #fff;
  text-decoration: none;
  transition: top 0.15s;
}

.skip-link:focus {
  top: 1rem;
}
</style>
