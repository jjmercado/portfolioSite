const baseURL = '/portfolioSite/'

// Alte Adressen aus der Devlog-Zeit, damit geteilte Links nicht ins Leere laufen (die Texte waren deutsch)
const redirects: Record<string, string> = {
  '/skills': '/de/about',
  '/status': '/de/games/blackbird',
  '/devlog': '/de/games/blackbird',
  '/devlog/project/blackbird': '/de/games/blackbird',
  '/devlog/blackbird/die-vision': '/de/games/blackbird',
  '/devlog/blackbird/statusquo': '/de/games/blackbird',
  '/devlog/blackbird/erlauterung': '/de/games/blackbird',
  '/devlog/blackbird/retopowarrior': '/de/games/blackbird/retopology',
  '/devlog/blackbird/texturing': '/de/games/blackbird/texturing',
  '/devlog/blackbird/texturing2': '/de/games/blackbird/texturing',
  '/devlog/blackbird/rigging': '/de/games/blackbird/rigging',
  '/devlog/blackbird/weightpaint': '/de/games/blackbird/weight-painting',
  '/devlog/blackbird/animation': '/de/games/blackbird/animation',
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
      link: [{ rel: 'icon', type: 'image/x-icon', href: `${baseURL}favicon.ico?v=2` }],
    }
  },
  hooks: {
    // Jede Seite zusätzlich unter /de, die Sprache liest useLocale() aus der Adresse
    'pages:extend'(pages) {
      pages.push(...pages.map(page => ({
        ...page,
        name: `de-${page.name}`,
        path: `/de${page.path === '/' ? '' : page.path}`,
      })))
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
