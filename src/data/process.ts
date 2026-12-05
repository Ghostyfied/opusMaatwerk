export interface Step {
  title: string
  text: string
  /** Aan deze stap zijn geen kosten verbonden */
  free: boolean
}

export const steps: Step[] = [
  {
    title: 'Oriënterend gesprek',
    text: 'Per telefoon of e-mail, en indien nodig bij jou thuis.',
    free: true,
  },
  {
    title: 'Inschatting',
    text: 'Een inschatting van uren en kosten, indien mogelijk.',
    free: true,
  },
  {
    title: 'Ontwerpschets',
    text: 'Indien nodig maak ik eerst een schets van het ontwerp.',
    free: false,
  },
  {
    title: 'Definitief ontwerp',
    text: 'Indien gewenst en mogelijk met een offerte voor een vaste prijs.',
    free: false,
  },
  {
    title: 'Planning',
    text: 'We spreken een aanvangsdatum af en ik ga aan de slag.',
    free: false,
  },
]

export const rates: { label: string; value: string; note?: string }[] = [
  { label: 'Uurtarief', value: '€\u00a055', note: 'excl. btw, op regiebasis' },
  { label: 'Kleinere klussen', value: 'Halve dag', note: 'minimumtarief, plus eventuele reistijd' },
  { label: 'Ontwerp(schets)', value: 'Vanaf €\u00a0300', note: 'op basis van het uurtarief' },
  { label: 'Betaaltermijn', value: '14 dagen', note: 'na versturen van de factuur' },
  { label: 'Garantie', value: '1 jaar', note: 'op de uitvoering' },
]

export const terms: string[] = [
  'Op alle klussen zijn deze algemene voorwaarden van toepassing, tenzij schriftelijk anders is overeengekomen.',
  'Tenzij er een vaste prijs wordt afgesproken, is het uurtarief voor opdrachten op regiebasis €\u00a055,- excl. btw. Dit tarief geldt voor alle werkzaamheden in de werkplaats of op locatie, reistijd buiten Culemborg, afrondende werkzaamheden zoals opruimen of afvoeren van afval, bestellingen regelen, ophalen van materialen vooraf of tijdens de klus, of inkopen die tijdens de klus gedaan moeten worden en redelijkerwijs niet te voorzien waren. Pauzetijd wordt niet gerekend.',
  'Voor kleinere klussen geldt een minimumtarief van een halve dag plus eventuele reistijd.',
  'Het uurtarief is inclusief de kosten voor het gebruik en onderhoud van mijn eigen gereedschap en machines, kosten voor administratie en verzekering, maar exclusief materiaalkosten, afvalkosten, parkeerkosten en huurkosten voor bijvoorbeeld een aanhanger, steiger of speciale machines. Deze kosten worden vooraf besproken.',
  'De betaaltermijn verloopt 14 dagen na versturen van de factuur.',
  'Op de uitvoering geef ik één jaar garantie, tenzij anders afgesproken.',
  'Bij intrekken van de opdracht ben je als opdrachtgever verplicht reeds gemaakte uren en kosten te vergoeden.',
  'Als er een ontwerp(schets) gemaakt moet worden, geldt daarvoor het uurtarief met een minimum van €\u00a0300,-. Dit wordt meteen in rekening gebracht.',
]
