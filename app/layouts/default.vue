<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-50 border-b border-line bg-ink/95">
      <nav class="wrap flex h-16 items-center justify-between gap-4" aria-label="Hauptmenü">
        <NuxtLink to="/" class="flex items-center gap-3 font-bold text-white">
          <span class="anvil h-9 w-9 bg-gold" :style="{ '--anvil': `url(${asset('/icon_anvil.png')})` }" aria-hidden="true" />
          <span class="hidden font-display text-2xl font-normal sm:inline">Jeremy Mercado</span>
          <span class="sr-only sm:hidden">Startseite</span>
        </NuxtLink>
        <div class="flex gap-5 sm:gap-8">
          <NuxtLink to="/games" class="py-2 hover:text-white" active-class="text-gold">Projekte</NuxtLink>
          <NuxtLink to="/about" class="py-2 hover:text-white" active-class="text-gold">Über mich</NuxtLink>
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
        <NuxtLink to="/impressum" class="hover:text-white">Impressum</NuxtLink>
        <NuxtLink to="/datenschutz" class="hover:text-white">Datenschutz</NuxtLink>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Amboss als Maske, damit er die Goldfarbe der Seite annimmt */
.anvil {
  mask: var(--anvil) center / contain no-repeat;
}
</style>
