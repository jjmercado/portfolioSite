<template>
  <div class="flex min-h-screen flex-col">
    <header class="sticky top-0 z-50 border-b border-line bg-ink/95">
      <nav class="wrap flex h-16 items-center justify-between gap-4" aria-label="Hauptmenü">
        <NuxtLink to="/" class="flex items-center gap-3 font-bold text-white">
          <img :src="asset('/icon_anvil.png')" alt="" class="h-9 w-9 object-contain">
          <span class="hidden sm:inline">Jeremy Mercado</span>
          <span class="sr-only sm:hidden">Startseite</span>
        </NuxtLink>
        <div class="flex gap-5 sm:gap-8">
          <NuxtLink to="/games" class="py-2 hover:text-white" active-class="text-violet-300">Projekte</NuxtLink>
          <NuxtLink to="/about" class="py-2 hover:text-white" active-class="text-violet-300">Über mich</NuxtLink>
          <a href="#kontakt" class="py-2 hover:text-white">Kontakt</a>
        </div>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer id="kontakt" class="mt-24 border-t border-line bg-panel">
      <div class="wrap grid gap-8 py-14 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <h2 class="h-section">Schreib mir</h2>
          <p class="mt-3 max-w-xl">Feedback zu den Spielen, eine Frage zu Blackbird oder eine Idee für ein gemeinsames Projekt: Ich freue mich über Post.</p>
          <a :href="`mailto:${CONTACT_EMAIL}`" class="btn mt-6">{{ CONTACT_EMAIL }}</a>
        </div>
        <div class="flex gap-6">
          <a href="https://github.com/jjmercado" class="link" rel="me">GitHub</a>
          <a href="https://linkedin.com/in/jeremy-mercado-773671296" class="link" rel="me">LinkedIn</a>
        </div>
      </div>
      <div class="wrap flex flex-wrap gap-x-6 gap-y-2 pb-8 text-sm">
        <span>© Jeremy Mercado</span>
        <NuxtLink to="/impressum" class="hover:text-white">Impressum</NuxtLink>
        <NuxtLink to="/datenschutz" class="hover:text-white">Datenschutz</NuxtLink>
      </div>
    </footer>
  </div>
</template>
