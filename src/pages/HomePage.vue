<script setup lang="ts">
import { RouterLink } from 'vue-router'
import heroPicture from '../assets/hero.jpg?w=800;1400;2000;2400&format=webp&quality=78&as=picture'
import logo from '../assets/logo.jpg?w=520&format=webp'
import portrait from '../assets/tijmen.jpg?w=460&format=webp&quality=85&as=picture'
import AppIcon from '../components/AppIcon.vue'
import AppPicture from '../components/AppPicture.vue'
import ProcessSteps from '../components/ProcessSteps.vue'
import ProjectGrid from '../components/ProjectGrid.vue'
import ReviewCard from '../components/ReviewCard.vue'
import { usePageMeta } from '../composables/usePageMeta'
import { featuredProjects } from '../data/projects'
import { reviews } from '../data/reviews'
import { site } from '../data/site'

usePageMeta({
  title: 'Opus Maatwerk | Timmerwerk op maat in Culemborg',
  description:
    'Timmerman in Culemborg voor kasten, trappen, overkappingen, schuren en hekken op maat. Tijmen denkt met je mee en zoekt de beste oplossing binnen je budget.',
  path: '/',
})
</script>

<template>
  <section class="hero">
    <AppPicture
      :picture="heroPicture"
      alt="Groen-wit houten tuinhek op maat tussen twee palen met lantaarns"
      sizes="100vw"
      eager
    />
    <h1>Timmerwerk op maat</h1>
  </section>

  <section class="section section--surface" aria-labelledby="intro-title">
    <div class="container">
      <h2 id="intro-title" class="visually-hidden">Over {{ site.name }}</h2>
      <div class="intro">
        <img class="intro-logo" :src="logo" alt="Logo Opus Maatwerk" width="260" height="260" />
        <p class="intro-text">
          Voor een oplossing op maat ben je bij mij aan het goede adres. Ik denk met je mee en zoek naar de beste
          opties binnen je budget, met gevoel voor stijl en kwaliteit. Het maakt niet uit of het om die overkapping
          gaat in die schuine hoek van de tuin, dat boekenkastje precies naast de schuifdeuren, of het vlierinkje
          boven het trapgat. In mijn carrière als musicus heb ik geleerd dat je kunt excelleren als je je werk met
          passie uitvoert. De coronacrisis heeft mij geleerd dat je die passie ook in andere dingen kwijt kan dan
          muziek. Daarom is jouw project bij mij in goede handen.
        </p>
        <AppPicture
          class="intro-photo"
          :picture="portrait"
          alt="Tijmen van Opus Maatwerk, leunend tegen een houten overkapping"
          sizes="240px"
          eager
        />
      </div>

      <div class="intro-actions">
        <a :href="`mailto:${site.email}`" class="intro-mail">
          <AppIcon name="mail" :size="22" />
          {{ site.email }}
        </a>
        <div class="intro-buttons">
          <RouterLink to="/projecten" class="btn btn--primary">Naar de fotogalerij</RouterLink>
          <RouterLink to="/werkwijze" class="btn btn--ghost">Werkwijze</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="work-title">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Projecten</span>
          <h2 id="work-title">Een greep uit het werk</h2>
        </div>
        <RouterLink to="/projecten" class="text-link">
          Alle projecten
          <AppIcon name="arrow" :size="18" />
        </RouterLink>
      </div>
      <ProjectGrid :projects="featuredProjects" />
    </div>
  </section>

  <section class="section section--dim" aria-labelledby="process-title">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Werkwijze</span>
          <h2 id="process-title">Van eerste idee tot oplevering</h2>
          <p>
            Afhankelijk van de klus zetten we in overleg deze stappen, of slaan we er juist een paar over. De eerste
            twee kosten je niets.
          </p>
        </div>
        <RouterLink to="/werkwijze" class="text-link">
          Werkwijze en tarieven
          <AppIcon name="arrow" :size="18" />
        </RouterLink>
      </div>
      <ProcessSteps />
    </div>
  </section>

  <section class="section" aria-labelledby="reviews-title">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Ervaringen</span>
          <h2 id="reviews-title">Wat klanten zeggen</h2>
        </div>
      </div>
      <div class="reviews">
        <ReviewCard v-for="review in reviews" :key="review.author" v-reveal :review="review" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  grid-template: 100% / 100%;
  height: clamp(17rem, 42vw, 33rem);
  overflow: hidden;
  background: var(--navy-deep);
}

.hero img {
  grid-area: 1 / 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 45%;
}

.hero::after {
  content: '';
  grid-area: 1 / 1;
  background: linear-gradient(to bottom, rgb(13 20 33 / 0.15) 30%, rgb(13 20 33 / 0.72));
}

.hero h1 {
  grid-area: 1 / 1;
  z-index: 1;
  align-self: end;
  padding: 0 var(--gutter) clamp(1.75rem, 5vw, 3.75rem);
  font-size: clamp(2.1rem, 6vw, 4.2rem);
  font-weight: 400;
  text-align: center;
  color: #fff;
  text-shadow: 0 1px 24px rgb(13 20 33 / 0.5);
}

.intro {
  display: grid;
  grid-template-columns: 16.25rem minmax(0, 1fr) 15rem;
  align-items: center;
  gap: clamp(2rem, 5vw, 4.5rem);
}

.intro-logo {
  width: 100%;
}

.intro-text {
  font-size: 1.1rem;
  line-height: 1.75;
}

.intro-photo {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
}

.intro-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.75rem;
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
}

.intro-mail {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  color: var(--navy);
  text-underline-offset: 0.25em;
}

.intro-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

.intro-buttons .btn {
  min-width: 14rem;
}

.reviews {
  columns: 2;
  column-gap: 1.5rem;
}

.reviews > * {
  margin-bottom: 1.5rem;
}

@media (max-width: 900px) {
  .intro {
    grid-template-columns: minmax(0, 1fr) 11rem;
  }

  .intro-logo {
    display: none;
  }

  .reviews {
    columns: 1;
  }
}

@media (max-width: 560px) {
  .intro {
    grid-template-columns: 1fr;
  }

  .intro-photo {
    width: 13rem;
    margin-inline: auto;
  }

  .intro-buttons,
  .intro-buttons .btn {
    width: 100%;
  }
}
</style>
