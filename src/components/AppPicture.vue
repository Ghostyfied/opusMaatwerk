<script setup lang="ts">
defineProps<{
  picture: Picture
  alt: string
  /** Rendered width hint for the browser, e.g. "(min-width: 900px) 33vw, 100vw" */
  sizes: string
  /** Load immediately instead of lazily (use for images at the top of a page) */
  eager?: boolean
}>()
</script>

<template>
  <img
    :src="picture.img.src"
    :srcset="picture.sources.webp"
    :sizes="sizes"
    :width="picture.img.w"
    :height="picture.img.h"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
  />
</template>
