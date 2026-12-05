/**
 * Projecten in de galerij.
 *
 * Foto's toevoegen: zet ze in `src/assets/projects/<slug>/` (jpg, png of webp).
 * Ze worden automatisch opgepikt en op bestandsnaam gesorteerd, dus noem ze
 * bijvoorbeeld 01.jpg, 02.jpg, 03.jpg. De bijschriften in `captions` horen in
 * dezelfde volgorde bij de foto's; laat een bijschrift leeg ('') als het niet
 * nodig is. Projecten zonder foto's worden niet getoond.
 */

export type Category = 'interieur' | 'exterieur'

interface ProjectDefinition {
  /** Mapnaam onder src/assets/projects/ */
  slug: string
  title: string
  category: Category
  /** Bijschrift per foto, in volgorde van de bestandsnamen */
  captions?: string[]
  /** Welke foto op de kaart staat (1 = eerste). Standaard de eerste. */
  cover?: number
  /** Toon op de homepage */
  featured?: boolean
}

export interface Photo {
  picture: Picture
  caption: string
  alt: string
}

export interface Project extends ProjectDefinition {
  photos: Photo[]
  coverPhoto: Photo
}

export const categoryLabels: Record<Category, string> = {
  interieur: 'Interieur',
  exterieur: 'Exterieur',
}

const definitions: ProjectDefinition[] = [
  {
    slug: 'kast-bamboe',
    title: 'Wandkast van bamboe',
    category: 'interieur',
    captions: ['Bamboeplaten hebben mooie zaagsnedes.', 'Kast met deels in hoogte verstelbare planken.'],
    cover: 2,
    featured: true,
  },
  {
    slug: 'schuur-met-lounge',
    title: 'Schuur met lounge',
    category: 'exterieur',
    captions: ['Schuur met lounge.'],
    featured: true,
  },
  {
    slug: 'ladeblok-eiken',
    title: 'Eiken ladeblok',
    category: 'interieur',
    captions: [
      'Bij een bestaand bureau moest nog een ladeblok gemaakt worden.',
      'Het eiken haalde ik uit een oude kerkbank uit Maastricht.',
      'Ontwerptekening.',
    ],
    featured: true,
  },
  {
    slug: 'hek-op-maat',
    title: 'Nieuw hek op maat',
    category: 'exterieur',
    captions: [
      'Een compleet nieuw hek op maat, geïnspireerd op zijn voorganger.',
      '',
      'Het oude hek was niet meer te redden.',
    ],
    featured: true,
  },
  {
    slug: 'wastafelkastje',
    title: 'Wastafelkastje van teak',
    category: 'interieur',
    captions: [
      'Wastafelkastje met legplankjes van massief teakhout. Eigen ontwerp, geïnspireerd op een jaren-vijftigmodel. Gemaakt van restanten van een oude scheepsvloer.',
    ],
    featured: true,
  },
  {
    slug: 'vlonderterras',
    title: 'Hardhouten vlonderterras',
    category: 'exterieur',
    captions: ['Hardhouten vlonderterras met wandbekleding van geschaafd Douglas.'],
    featured: true,
  },
  {
    slug: 'boekenkast-schuifdeuren',
    title: 'Boekenkast rondom schuifdeuren',
    category: 'interieur',
    captions: ['Boekenkast rondom schuifdeuren, 2,75 m hoog, met in hoogte verstelbare planken.'],
  },
  {
    slug: 'trapleuning-kinderkamer',
    title: 'Trapleuning kinderkamer',
    category: 'interieur',
    captions: [
      'Het ontwerp moest licht en luchtig zijn, maar toch bestand tegen klauterende kinderen…',
      '… vandaar een stalen frame.',
    ],
  },
  {
    slug: 'radiatorombouw',
    title: 'Radiatorombouw',
    category: 'interieur',
    captions: ['Radiatorombouw met vensterbank van MDF.', 'De frontpanelen werden in de werkplaats voorbereid.'],
  },
  {
    slug: 'schuurdak-asperen',
    title: 'Schuurdak en overkapping',
    category: 'exterieur',
    captions: [
      'Nieuw schuurdak met ruimere en beter ingedeelde overkapping van Douglashout.',
      'Grotere klussen doe ik samen met Jos Bodewes (Fa. Kompaan).',
    ],
  },

  // Onderstaande projecten staan op de oude site; ze verschijnen zodra er
  // foto's in de bijbehorende map staan.
  {
    slug: 'zoldertrap',
    title: 'Zoldertrap',
    category: 'interieur',
    captions: ['Zoldertrap.', 'Stootborden en spijlen.'],
  },
  {
    slug: 'balkon-staander',
    title: 'Nieuwe staander voor balkon',
    category: 'exterieur',
    captions: ['Nieuwe staander voor balkon.'],
  },
  {
    slug: 'raam-caetshage',
    title: 'Nieuw raam voor boerderijwinkel Caetshage',
    category: 'exterieur',
    captions: ['Nieuw raam voor boerderijwinkel Caetshage.'],
  },
  {
    slug: 'wandkast',
    title: 'Wandkast naar ontwerp van de klant',
    category: 'interieur',
    captions: ['Wandkast naar ontwerp van de klant.', 'Deurtjes.'],
  },
  {
    slug: 'tuinschuurtje',
    title: 'Schuurtje voor tuingereedschap',
    category: 'exterieur',
    captions: ['Schuurtje voor tuingereedschap.'],
  },
  {
    slug: 'uitbreiding-caetshage',
    title: 'Uitbreiding boerderijwinkel Caetshage',
    category: 'interieur',
    captions: [
      'Uitbreiding boerderijwinkel Caetshage.',
      'Voor een tijdelijke wand maakten we verplaatsbare panelen. Die kunnen later weer gebruikt worden als de definitieve wand wordt doorgetrokken. Zo gaat er geen materiaal verloren.',
      'De doorgang maakten we met klapdeurtjes naar eigen ontwerp, met underlaymentplaten om in stijl te blijven met de rest van de ruimte.',
    ],
  },
  {
    slug: 'badkamerhoek',
    title: 'Kast op maat in de badkamer',
    category: 'interieur',
    captions: [
      'Ken je dat? Zo’n onmogelijk hoekje, achter het bad, naast de wasmachine, onder een schuin dak…',
      'Je kunt het maar beter praktisch inrichten. Op maat.',
    ],
  },
]

const pictures = import.meta.glob<Picture>('../assets/projects/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
  query: { w: '480;960;1600', format: 'webp', quality: '78', as: 'picture' },
})

const picturesBySlug = new Map<string, Picture[]>()
for (const path of Object.keys(pictures).sort((a, b) => a.localeCompare(b, 'nl', { numeric: true }))) {
  const slug = path.split('/').at(-2)!
  if (!picturesBySlug.has(slug)) picturesBySlug.set(slug, [])
  picturesBySlug.get(slug)!.push(pictures[path])
}

export const projects: Project[] = definitions.flatMap((definition) => {
  const found = picturesBySlug.get(definition.slug) ?? []
  if (found.length === 0) return []

  const photos = found.map((picture, index) => {
    const caption = definition.captions?.[index] ?? ''
    return { picture, caption, alt: caption || `${definition.title}, foto ${index + 1}` }
  })
  const coverPhoto = photos[(definition.cover ?? 1) - 1] ?? photos[0]
  return [{ ...definition, photos, coverPhoto }]
})

export const featuredProjects = projects.filter((project) => project.featured)
