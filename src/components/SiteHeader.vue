<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import logo from '../assets/logo.jpg?w=160&format=webp'
import AppIcon from './AppIcon.vue'

const links = [
  { to: '/', label: 'Home' },
  { to: '/projecten', label: 'Projecten' },
  { to: '/werkwijze', label: 'Werkwijze' },
]

const route = useRoute()
const open = ref(false)
const scrolled = ref(false)

watch(() => route.fullPath, () => (open.value = false))

function onScroll() {
  scrolled.value = window.scrollY > 8
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="container bar">
      <RouterLink to="/" class="brand" aria-label="Opus Maatwerk, naar home">
        <img :src="logo" alt="" width="48" height="48" />
        <span>Opus Maatwerk</span>
      </RouterLink>

      <button
        class="toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="site-nav"
        @click="open = !open"
      >
        <AppIcon :name="open ? 'close' : 'menu'" :size="24" />
        <span class="visually-hidden">Menu</span>
      </button>

      <nav id="site-nav" class="nav" aria-label="Hoofdmenu">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="link" @click="open = false">
          {{ link.label }}
        </RouterLink>
        <RouterLink :to="{ hash: '#contact' }" class="btn btn--primary cta" @click="open = false">
          Contact
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgb(247 244 238 / 0.88);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s;
}

.header.is-scrolled,
.header.is-open {
  border-color: var(--line);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: var(--header-height);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 550;
  letter-spacing: -0.01em;
  text-decoration: none;
  color: var(--navy);
}

.brand img {
  width: 48px;
  height: 48px;
  border-radius: 8px;
}

.nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.link {
  position: relative;
  padding-block: 0.4rem;
  font-weight: 550;
  text-decoration: none;
  color: var(--ink);
}

.link::after {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 2px;
  border-radius: 2px;
  background: var(--wood);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease;
}

.link:hover::after,
.link.router-link-exact-active::after {
  transform: scaleX(1);
}

.cta {
  padding: 0.65rem 1.25rem;
}

.toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--navy);
  cursor: pointer;
}

@media (max-width: 760px) {
  .toggle {
    display: inline-flex;
  }

  .nav {
    position: absolute;
    inset: 100% 0 auto 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 0.5rem var(--gutter) 1.5rem;
    background: var(--paper);
    border-bottom: 1px solid var(--line);
    box-shadow: 0 24px 32px -24px rgb(27 34 48 / 0.25);
  }

  .is-open .nav {
    display: flex;
  }

  .link {
    padding-block: 0.9rem;
    font-size: 1.15rem;
    border-bottom: 1px solid var(--line);
  }

  .link::after {
    display: none;
  }

  .link.router-link-exact-active {
    color: var(--wood);
  }

  .cta {
    margin-top: 1.25rem;
    padding: 0.9rem 1.25rem;
  }
}
</style>
