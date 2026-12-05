<script setup lang="ts">
import { ref } from 'vue'
import { categoryLabels, type Project } from '../data/projects'
import AppIcon from './AppIcon.vue'
import AppPicture from './AppPicture.vue'
import ProjectLightbox from './ProjectLightbox.vue'

defineProps<{ projects: Project[] }>()

const active = ref<Project | null>(null)
</script>

<template>
  <ul class="grid">
    <li v-for="project in projects" :key="project.slug" v-reveal>
      <button type="button" class="card" @click="active = project">
        <span class="thumb">
          <AppPicture
            :picture="project.coverPhoto.picture"
            :alt="project.coverPhoto.alt"
            sizes="(min-width: 1000px) 360px, (min-width: 640px) 50vw, 100vw"
          />
          <span class="zoom"><AppIcon name="expand" :size="18" /></span>
        </span>
        <span class="title">{{ project.title }}</span>
        <span class="meta">
          {{ categoryLabels[project.category] }} ·
          {{ project.photos.length }} {{ project.photos.length === 1 ? 'foto' : 'foto’s' }}
        </span>
      </button>
    </li>
  </ul>

  <ProjectLightbox :project="active" @close="active = null" />
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.5rem, 3vw, 2.25rem) clamp(1rem, 2.5vw, 1.75rem);
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}

.thumb {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius);
  background: var(--paper-dim);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.card:hover .thumb img,
.card:focus-visible .thumb img {
  transform: scale(1.045);
}

.zoom {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  display: grid;
  place-items: center;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.92);
  color: var(--navy);
  opacity: 0;
  transform: translateY(6px);
  transition:
    opacity 0.25s,
    transform 0.25s;
}

.card:hover .zoom,
.card:focus-visible .zoom {
  opacity: 1;
  transform: none;
}

.title {
  margin-top: 0.95rem;
  font-family: var(--font-display);
  font-size: 1.25rem;
  line-height: 1.25;
  color: var(--ink);
}

.meta {
  margin-top: 0.2rem;
  font-size: 0.925rem;
  color: var(--muted);
}

@media (max-width: 1000px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

@media (hover: none) {
  .zoom {
    opacity: 1;
    transform: none;
  }
}
</style>
