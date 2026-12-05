<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type { Project } from '../data/projects'
import AppIcon from './AppIcon.vue'
import AppPicture from './AppPicture.vue'

const props = defineProps<{ project: Project | null }>()
const emit = defineEmits<{ close: [] }>()

const dialog = ref<HTMLDialogElement>()
const index = ref(0)

const photo = computed(() => props.project?.photos[index.value])
const count = computed(() => props.project?.photos.length ?? 0)

watch(
  () => props.project,
  async (project) => {
    if (project) {
      index.value = Math.max(0, project.photos.indexOf(project.coverPhoto))
      await nextTick()
      if (!dialog.value?.open) dialog.value?.showModal()
    } else if (dialog.value?.open) {
      dialog.value.close()
    }
  },
)

function step(delta: number) {
  if (count.value < 2) return
  index.value = (index.value + delta + count.value) % count.value
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}

// Close when the dark area around the photo is clicked
function onClick(event: MouseEvent) {
  const target = event.target as HTMLElement
  if (target === dialog.value || target.dataset.backdrop !== undefined) dialog.value?.close()
}

let touchStartX = 0

function onTouchStart(event: TouchEvent) {
  touchStartX = event.changedTouches[0].clientX
}

function onTouchEnd(event: TouchEvent) {
  const distance = event.changedTouches[0].clientX - touchStartX
  if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1)
}
</script>

<template>
  <dialog
    ref="dialog"
    class="lightbox"
    :aria-label="project?.title"
    @close="emit('close')"
    @keydown="onKeydown"
    @click="onClick"
  >
    <div v-if="project && photo" class="frame" data-backdrop>
      <header class="top">
        <div>
          <p class="title">{{ project.title }}</p>
          <p v-if="count > 1" class="counter">{{ index + 1 }} / {{ count }}</p>
        </div>
        <button type="button" class="round" @click="dialog?.close()">
          <AppIcon name="close" :size="22" />
          <span class="visually-hidden">Sluiten</span>
        </button>
      </header>

      <div class="stage" data-backdrop @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
        <button v-if="count > 1" type="button" class="round nav prev" @click="step(-1)">
          <AppIcon name="left" :size="22" />
          <span class="visually-hidden">Vorige foto</span>
        </button>
        <AppPicture :key="photo.picture.img.src" :picture="photo.picture" :alt="photo.alt" sizes="100vw" eager />
        <button v-if="count > 1" type="button" class="round nav next" @click="step(1)">
          <AppIcon name="right" :size="22" />
          <span class="visually-hidden">Volgende foto</span>
        </button>
      </div>

      <p class="caption" aria-live="polite">{{ photo.caption }}</p>
    </div>
  </dialog>
</template>

<style scoped>
.lightbox {
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgb(13 20 33 / 0.96);
  color: #fff;
}

.lightbox::backdrop {
  background: rgb(13 20 33 / 0.96);
}

.frame {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: 100%;
  padding: clamp(0.75rem, 2.5vw, 1.5rem);
  gap: clamp(0.75rem, 2vw, 1.25rem);
}

.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  line-height: 1.25;
}

.counter {
  font-size: 0.9rem;
  color: rgb(255 255 255 / 0.65);
  font-variant-numeric: tabular-nums;
}

.stage {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 0;
}

.stage img {
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: 100%;
  min-height: 0;
  border-radius: var(--radius-s);
  object-fit: contain;
  animation: fade 0.25s ease;
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

.round {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 2.9rem;
  height: 2.9rem;
  border: 0;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.12);
  color: #fff;
  cursor: pointer;
  transition: background-color 0.2s;
}

.round:hover {
  background: rgb(255 255 255 / 0.24);
}

.nav {
  position: absolute;
  top: 50%;
  z-index: 1;
  translate: 0 -50%;
  background: rgb(13 20 33 / 0.55);
  backdrop-filter: blur(6px);
}

.nav:hover {
  background: rgb(13 20 33 / 0.8);
}

.prev {
  left: 0;
}

.next {
  right: 0;
}

.caption {
  max-width: 44rem;
  min-height: 1.65em;
  margin-inline: auto;
  text-align: center;
  color: rgb(255 255 255 / 0.88);
}
</style>
