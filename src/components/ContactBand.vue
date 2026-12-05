<script setup lang="ts">
import { mailto, site } from '../data/site'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="contact" class="container wrap" aria-labelledby="contact-title">
    <div v-reveal class="band">
      <div>
        <span class="eyebrow">Contact</span>
        <h2 id="contact-title">Een klus in gedachten?</h2>
        <p>
          Vertel me wat je voor ogen hebt. Het oriënterende gesprek en een eerste inschatting van de kosten zijn
          gratis.
        </p>
      </div>
      <div class="actions">
        <a :href="mailto" class="btn btn--light">
          <AppIcon name="mail" />
          Mail {{ site.owner }}
        </a>
        <a :href="`mailto:${site.email}`" class="address">{{ site.email }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wrap {
  padding-block: clamp(1rem, 3vw, 2rem) clamp(3rem, 7vw, 5rem);
}

.band {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 2rem 3rem;
  padding: clamp(2rem, 6vw, 4rem);
  border-radius: var(--radius-l);
  background:
    radial-gradient(120% 140% at 100% 0%, rgb(217 164 108 / 0.22), transparent 55%),
    var(--navy);
  color: #fff;
}

.eyebrow {
  color: var(--wood-light);
}

p {
  max-width: 32rem;
  margin-top: 1rem;
  color: rgb(255 255 255 / 0.82);
}

.actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
}

.address {
  color: rgb(255 255 255 / 0.85);
  text-underline-offset: 0.25em;
}

.address:hover {
  color: #fff;
}

@media (max-width: 760px) {
  .band {
    grid-template-columns: 1fr;
  }

  .actions {
    align-items: flex-start;
  }
}
</style>
