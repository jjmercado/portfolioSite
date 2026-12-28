/**
 * Englisch liegt unter der normalen Adresse, Deutsch unter /de (siehe pages:extend in nuxt.config.ts).
 *   t('English', 'Deutsch')  Text in der aktuellen Sprache
 *   to('/games')             Link innerhalb der aktuellen Sprache
 */
export const useLocale = () => {
  const route = useRoute()
  const locale = computed(() => /^\/de(\/|$)/.test(route.path) ? 'de' : 'en')

  const t = <const A, const B>(en: A, de: B): A | B => locale.value === 'de' ? de : en
  const to = (path: string) => locale.value === 'de' ? localizePath(path, 'de') : path

  return { locale, t, to }
}

/** '/games' wird zu '/de/games', '/' zu '/de' */
export const localizePath = (path: string, locale: string) =>
  locale === 'de' ? `/de${path === '/' ? '' : path}` : path
