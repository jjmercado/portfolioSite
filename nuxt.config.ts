const baseURL = '/portfolioSite/'

// Alte Adressen aus der Devlog-Zeit, damit geteilte Links nicht ins Leere laufen
const redirects: Record<string, string> = {
  '/skills': '/about',
  '/status': '/games/blackbird',
  '/devlog': '/games/blackbird',
  '/devlog/project/blackbird': '/games/blackbird',
  '/devlog/blackbird/die-vision': '/games/blackbird',
  '/devlog/blackbird/statusquo': '/games/blackbird',
  '/devlog/blackbird/erlauterung': '/games/blackbird',
  '/devlog/blackbird/retopowarrior': '/games/blackbird/retopology',
  '/devlog/blackbird/texturing': '/games/blackbird/texturing',
  '/devlog/blackbird/texturing2': '/games/blackbird/texturing',
  '/devlog/blackbird/rigging': '/games/blackbird/rigging',
  '/devlog/blackbird/weightpaint': '/games/blackbird/weight-painting',
  '/devlog/blackbird/animation': '/games/blackbird/animation',
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/content',
    '@nuxt/image'
  ],
  tailwindcss: { cssPath: '~/assets/css/tailwind.css' },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'de' },
      link: [{ rel: 'icon', type: 'image/x-icon', href: `${baseURL}favicon.ico?v=2` }],
    }
  },
  routeRules: Object.fromEntries(
    Object.entries(redirects).map(([from, to]) => [from, { redirect: baseURL + to.slice(1) }])
  ),
  nitro: {
    prerender: { routes: Object.keys(redirects) }
  },
  content: {
    renderer: {
      anchorLinks: {
        h2: false,
        h3: false,
        h4: false
      }
    }
  }
})
