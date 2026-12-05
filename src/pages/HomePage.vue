<script setup lang="ts">
import { RouterLink } from 'vue-router'
import heroPicture from '../assets/projects/schuur-met-lounge/02.jpg?w=640;1000;1500&format=webp&quality=80&as=picture'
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

const promises = ['Eerste gesprek kosteloos', 'Eén jaar garantie', 'Culemborg en omgeving']
</script>

<template>
  <section class="container hero">
    <div class="hero-text">
      <span class="eyebrow">Timmerman in Culemborg</span>
      <h1>Timmerwerk <em>op maat</em></h1>
      <p class="lead">
        Van het boekenkastje precies naast de schuifdeuren tot de overkapping in die schuine hoek van de tuin. Ik denk
        met je mee en maak wat past, met gevoel voor stijl en kwaliteit.
      </p>
      <div class="hero-actions">
        <RouterLink :to="{ hash: '#contact' }" class="btn btn--primary">Neem contact op</RouterLink>
        <RouterLink to="/projecten" class="btn btn--ghost">
          Bekijk projecten
          <AppIcon name="arrow" :size="18" />
        </RouterLink>
      </div>
      <ul class="promises">
        <li v-for="promise in promises" :key="promise">
          <AppIcon name="check" :size="18" />
          {{ promise }}
        </li>
      </ul>
    </div>

    <div class="hero-media">
      <AppPicture
        :picture="heroPicture"
        alt="Overdekte lounge van Douglashout met ingebouwde bank en wandverlichting"
        sizes="(min-width: 900px) 520px, 100vw"
        eager
      />
      <figure class="hero-quote">
        <blockquote>“Het was echt maatwerk!”</blockquote>
        <figcaption>Jeanette Spijker, Culemborg</figcaption>
      </figure>
    </div>
  </section>

  <section class="section section--surface" aria-labelledby="about-title">
    <div class="container about">
      <div v-reveal class="about-photo">
        <AppPicture :picture="portrait" alt="Tijmen van Opus Maatwerk, leunend tegen een houten overkapping" sizes="(min-width: 900px) 380px, 80vw" />
      </div>
      <div v-reveal class="about-text">
        <span class="eyebrow">Over {{ site.owner }}</span>
        <h2 id="about-title">Met passie gemaakt, precies op maat</h2>
        <p>
          Voor een oplossing op maat ben je bij mij aan het goede adres. Ik denk met je mee en zoek naar de beste
          opties binnen je budget, met gevoel voor stijl en kwaliteit. Het maakt niet uit of het om die overkapping
          gaat in die schuine hoek van de tuin, dat boekenkastje precies naast de schuifdeuren, of het vlierinkje
          boven het trapgat.
        </p>
        <p>
          In mijn carrière als musicus heb ik geleerd dat je kunt excelleren als je je werk met passie uitvoert. De
          coronacrisis heeft mij geleerd dat je die passie ook in andere dingen kwijt kan dan muziek. Daarom is jouw
          project bij mij in goede handen.
        </p>
        <a :href="`mailto:${site.email}`" class="text-link">
          <AppIcon name="mail" :size="18" />
          {{ site.email }}
        </a>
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
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  padding-block: clamp(2rem, 6vw, 4.5rem) clamp(3.5rem, 8vw, 6rem);
}

h1 em {
  font-style: italic;
  font-weight: 400;
  color: var(--wood);
}

.lead {
  max-width: 33rem;
  margin-top: 1.5rem;
  font-size: clamp(1.1rem, 1.6vw, 1.25rem);
  color: var(--muted);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

.promises {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
  font-size: 0.95rem;
  font-weight: 550;
  color: var(--ink);
}

.promises li {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.promises svg {
  color: var(--wood);
}

.hero-media {
  position: relative;
}

.hero-media img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: var(--radius-l);
}

.hero-quote {
  position: absolute;
  left: -2rem;
  bottom: 2rem;
  max-width: 17rem;
  margin: 0;
  padding: 1.1rem 1.3rem;
  border-radius: var(--radius);
  background: var(--surface);
  box-shadow: var(--shadow);
}

.hero-quote blockquote {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-style: italic;
  line-height: 1.25;
  color: var(--navy);
}

.hero-quote figcaption {
  margin-top: 0.4rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.about {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
}

.about-photo img {
  width: 100%;
  max-width: 24rem;
  margin-inline: auto;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  border-radius: var(--radius-l);
}

.about-text {
  max-width: 36rem;
}

.about-text p {
  margin-top: 1.25rem;
}

.about-text .text-link {
  margin-top: 1.75rem;
}

.reviews {
  columns: 2;
  column-gap: 1.5rem;
}

.reviews > * {
  margin-bottom: 1.5rem;
}

@media (max-width: 900px) {
  .hero,
  .about {
    grid-template-columns: 1fr;
  }

  .hero-media img {
    aspect-ratio: 4 / 3;
  }

  .hero-quote {
    left: 1rem;
    bottom: 1rem;
  }

  .about-photo img {
    max-width: 18rem;
    margin-inline: 0;
  }

  .reviews {
    columns: 1;
  }
}

@media (max-width: 480px) {
  .hero-actions .btn {
    width: 100%;
  }

  .promises {
    flex-direction: column;
  }
}
</style>
