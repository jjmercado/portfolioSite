<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-50 border-b border-line bg-ink/95">
      <nav class="wrap flex h-16 items-center justify-between gap-4" :aria-label="t('Main menu', 'Hauptmenü')">
        <NuxtLink :to="to('/')" class="flex items-center gap-3 font-bold text-white">
          <span class="anvil h-9 w-9 bg-gold" :style="{ '--anvil': `url(${asset('/icon_anvil.png')})` }" aria-hidden="true" />
          <span class="hidden font-display text-2xl font-normal sm:inline">Jeremy Mercado</span>
          <span class="sr-only sm:hidden">{{ t('Home', 'Startseite') }}</span>
        </NuxtLink>
        <div class="flex gap-5 sm:gap-8">
          <NuxtLink :to="to('/games')" class="py-2 hover:text-white" active-class="text-gold">{{ t('Projects', 'Projekte') }}</NuxtLink>
          <NuxtLink :to="to('/about')" class="py-2 hover:text-white" active-class="text-gold">{{ t('About', 'Über mich') }}</NuxtLink>
          <NuxtLink :to="otherLanguage" class="py-2 hover:text-white" :lang="t('de', 'en')" :hreflang="t('de', 'en')" :aria-label="t('Auf Deutsch lesen', 'Read in English')">{{ t('DE', 'EN') }}</NuxtLink>
        </div>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="mt-24 border-t border-line">
      <div class="wrap flex flex-wrap gap-x-6 gap-y-3 py-8 text-base">
        <span class="mr-auto">© Jeremy Mercado</span>
        <a href="https://github.com/jjmercado" class="hover:text-white" rel="me">GitHub</a>
        <a href="https://linkedin.com/in/jeremy-mercado-773671296" class="hover:text-white" rel="me">LinkedIn</a>
        <NuxtLink :to="to('/impressum')" class="hover:text-white">{{ t('Legal notice', 'Impressum') }}</NuxtLink>
        <NuxtLink :to="to('/datenschutz')" class="hover:text-white">{{ t('Privacy', 'Datenschutz') }}</NuxtLink>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { locale, t, to } = useLocale()

const otherLanguage = computed(() =>
  locale.value === 'de' ? route.path.replace(/^\/de/, '') || '/' : localizePath(route.path, 'de'))

useHead({ htmlAttrs: { lang: locale } })
</script>

<style scoped>
/* Amboss als Maske, damit er die Goldfarbe der Seite annimmt */
.anvil {
  mask: var(--anvil) center / contain no-repeat;
}
</style>
