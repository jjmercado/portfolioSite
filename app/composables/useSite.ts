export const SITE_URL = 'https://jjmercado.github.io/portfolioSite'

/** Pfad zu einer Datei in public/, inklusive baseURL (GitHub Pages liegt in einem Unterordner). */
export const asset = (path: string) =>
  useRuntimeConfig().app.baseURL.replace(/\/$/, '') + path

/** Titel, Beschreibung, Vorschaubild und Canonical für eine Seite. */
export const usePageMeta = (options: { title: string; description: string; path: string; image?: string }) => {
  const image = SITE_URL + (options.image ?? '/preview-image.jpg')
  const url = SITE_URL + options.path

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogImage: image,
    ogUrl: url,
    ogType: 'website',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
