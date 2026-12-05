import { useHead } from '@unhead/vue'
import { site } from '../data/site'

export function usePageMeta(options: { title: string; description: string; path: string; noindex?: boolean }) {
  const url = site.url + options.path
  useHead({
    title: options.title,
    meta: [
      { name: 'description', content: options.description },
      { property: 'og:title', content: options.title },
      { property: 'og:description', content: options.description },
      { property: 'og:url', content: url },
      ...(options.noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
    link: options.noindex ? [] : [{ rel: 'canonical', href: url }],
  })
}
