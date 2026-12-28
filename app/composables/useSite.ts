export const SITE_URL = 'https://jjmercado.github.io/portfolioSite'

/** Pfad zu einer Datei in public/, inklusive baseURL (GitHub Pages liegt in einem Unterordner). */
export const asset = (path: string) =>
  useRuntimeConfig().app.baseURL.replace(/\/$/, '') + path

/** Titel, Beschreibung, Vorschaubild und Sprachverweise für eine Seite. `path` ist der Pfad ohne /de. */
export const usePageMeta = (options: { title: string; description: string; path: string; image?: string }) => {
  const { locale } = useLocale()
  const image = SITE_URL + (options.image ?? '/preview-image.jpg')
  const en = SITE_URL + options.path
  const de = SITE_URL + localizePath(options.path, 'de')
  const url = locale.value === 'de' ? de : en

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogImage: image,
    ogUrl: url,
    ogType: 'website',
    ogLocale: locale.value === 'de' ? 'de_DE' : 'en_US',
    twitterCard: 'summary_large_image',
  })
  useHead({
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hreflang: 'en', href: en },
      { rel: 'alternate', hreflang: 'de', href: de },
      { rel: 'alternate', hreflang: 'x-default', href: en },
    ],
  })
}

export const CONTACT_EMAIL = 'astralanvil@gmail.com'

/** Anbieterangaben für Impressum und Datenschutz */
export const OWNER = {
  name: 'Jeremy Mercado',
  street: 'Nürnberger Str. 29',
  city: '91220 Schnaittach',
  phone: '015204219647',
  vatId: 'DE466450938',
}
