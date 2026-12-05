export const site = {
  name: 'Opus Maatwerk',
  tagline: 'Timmerwerk op maat',
  owner: 'Tijmen',
  email: 'tijmen@wehlburg.nu',
  city: 'Culemborg',
  kvk: '51404362',
  url: 'https://opusmaatwerk.nl',
} as const

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Aanvraag via opusmaatwerk.nl')}`
