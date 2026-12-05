<script setup lang="ts">
import type { Review } from '../data/reviews'

defineProps<{ review: Review }>()
</script>

<template>
  <figure class="review">
    <svg class="mark" width="34" height="26" viewBox="0 0 34 26" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 26V15.6C0 6.9 4.6 1.6 13 0l1.3 3.7C10 5 7.9 7.7 7.7 11.4H14V26H0Zm19 0V15.6C19 6.9 23.6 1.6 32 0l1.3 3.7c-4.3 1.3-6.4 4-6.6 7.7H33V26H19Z"
      />
    </svg>
    <blockquote>
      <p v-for="(paragraph, index) in review.paragraphs" :key="index">{{ paragraph }}</p>
    </blockquote>
    <figcaption>
      <strong>{{ review.author }}</strong>
      <span>{{ review.place }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.review {
  margin: 0;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  border-radius: var(--radius);
  background: var(--sage);
  break-inside: avoid;
}

.mark {
  color: var(--navy);
  opacity: 0.85;
}

blockquote {
  margin: 1.1rem 0 0;
  display: grid;
  gap: 0.8rem;
}

figcaption {
  display: flex;
  flex-direction: column;
  margin-top: 1.4rem;
  padding-top: 1.1rem;
  border-top: 1px solid rgb(29 55 90 / 0.14);
  line-height: 1.4;
}

figcaption span {
  font-size: 0.925rem;
  color: var(--muted);
}
</style>
