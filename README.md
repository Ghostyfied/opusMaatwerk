# Opus Maatwerk

Website van Opus Maatwerk (timmerwerk op maat, Culemborg): <https://opusmaatwerk.nl>

Vue 3 + Vite + TypeScript. De pagina's worden bij het bouwen omgezet naar statische HTML
([vite-ssg](https://github.com/antfu-collective/vite-ssg)) en gehost op GitHub Pages. Er is geen backend.

## Ontwikkelen

```bash
npm install
npm run dev      # lokale ontwikkelserver
npm run build    # typecheck + statische site in dist/
npm run preview  # dist/ lokaal bekijken
```

Node 22 of nieuwer is nodig.

## Inhoud aanpassen

| Wat | Waar |
| --- | --- |
| Contactgegevens, KvK-nummer | `src/data/site.ts` |
| Projecten en bijschriften | `src/data/projects.ts` |
| Projectfoto's | `src/assets/projects/<slug>/` |
| Reviews | `src/data/reviews.ts` |
| Werkwijze, tarieven, voorwaarden | `src/data/process.ts` |
| Teksten op de homepage | `src/pages/HomePage.vue` |
| Logo | `src/assets/logo.jpg` |
| Headerfoto op de homepage | `src/assets/hero.jpg` |
| Portretfoto | `src/assets/tijmen.jpg` |
| Kleuren en lettertypen | `src/styles/main.css` (bovenaan, onder `:root`) |

### Foto's toevoegen aan de galerij

1. Zet de foto's in `src/assets/projects/<slug>/`, waarbij `<slug>` de mapnaam is die bij het project in
   `src/data/projects.ts` staat. Bijvoorbeeld `src/assets/projects/zoldertrap/01.jpg`.
2. Noem ze in de gewenste volgorde: `01.jpg`, `02.jpg`, `03.jpg`, ... (jpg, png of webp).
3. De bijschriften in `captions` horen in dezelfde volgorde bij de foto's.

Verkleinen hoeft niet: bij het bouwen worden alle foto's automatisch omgezet naar WebP in drie formaten.
Originelen van rond de 2000 pixels breed zijn ruim voldoende.

Alle 17 projecten van de oude site staan al in `projects.ts`. Een project verschijnt vanzelf zodra er
minstens één foto in zijn map staat. Een nieuw project toevoegen is een nieuw blok in `projects.ts` plus
een map met foto's. Met `featured: true` komt een project ook op de homepage, met `cover: 2` staat de
tweede foto op de kaart.

### Logo vervangen

Vervang `src/assets/logo.jpg` door de nieuwe versie (vierkant). Bij een ander bestandstype (bijvoorbeeld
`logo.svg`) ook de import bovenin `src/components/SiteHeader.vue` aanpassen.

## Publiceren

Elke push naar `main` bouwt de site en zet hem op GitHub Pages
(`.github/workflows/deploy.yml`). Zonder eigen domein staat de site op
`https://<github-gebruikersnaam>.github.io/opusMaatwerk/`; het juiste basispad wordt bij het bouwen
automatisch ingesteld, dus bij het koppelen van het domein hoeft er niets in de code te veranderen.
Eenmalig instellen in de repository:

1. **Settings → Pages → Source**: kies *GitHub Actions*.
2. **Settings → Pages → Custom domain**: vul `opusmaatwerk.nl` in en zet *Enforce HTTPS* aan zodra dat kan.
3. DNS bij de domeinregistrar:
   - `A`-records voor `opusmaatwerk.nl` naar `185.199.108.153`, `185.199.109.153`, `185.199.110.153`
     en `185.199.111.153`
   - `CNAME`-record voor `www` naar `<github-gebruikersnaam>.github.io`

De oude adressen `/fotos-van-projecten/` en `/fotos-van-projecten/exterieur` verwijzen door naar
`/projecten`; `/werkwijze` is hetzelfde gebleven.
