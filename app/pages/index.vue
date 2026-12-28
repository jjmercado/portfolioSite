<template>
  <div>
    <section class="relative isolate overflow-hidden">
      <img :src="asset('/games/blackbird/images/daemmerung.jpg')" alt="" class="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_60%]">
      <div class="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />
      <div class="wrap pb-56 pt-20 sm:pb-80 sm:pt-28">
        <h1 class="max-w-3xl text-5xl leading-none drop-shadow-lg sm:text-7xl">Hi, ich bin Jeremy. Ich entwickle Spiele.</h1>
        <p class="mt-6 max-w-xl text-xl text-white drop-shadow">
          Gerade baue ich Blackbird, mein erstes eigenes 3D-Spiel. Davor habe ich vier Arcade-Klassiker in C++ nachgebaut, um die Grundlagen zu lernen.
        </p>
      </div>
    </section>

    <section class="wrap relative -mt-36 sm:-mt-52" aria-labelledby="blackbird">
      <div class="overflow-hidden rounded-xl border border-line bg-panel">
        <Clip src="/games/blackbird/videos/teaser.mp4" poster="/games/blackbird/images/teaser.jpg" label="Szenen aus Blackbird: das Dorf, Kämpfe mit Feuer und Kristallen und ein Drache" fill frame-class="aspect-video bg-black" />
        <div class="grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 id="blackbird" class="h-section">Blackbird</h2>
            <p class="mt-3 max-w-2xl text-xl">
              Ein Singleplayer-Action-RPG im Stil der alten MMOs, für Leute, die keine 40 Stunden pro Woche mehr zum Spielen haben. Prototyp in Entwicklung, für PC und Smartphone.
            </p>
          </div>
          <NuxtLink to="/games/blackbird" class="btn justify-self-start">Blackbird ansehen</NuxtLink>
        </div>
      </div>
    </section>

    <section class="wrap pt-20">
      <h2 class="h-section">Klassiker in C++</h2>
      <p class="mt-3 max-w-2xl">Ohne Engine, nur C++ und SFML. Alle vier kannst du für Windows und Linux herunterladen, der Quellcode liegt auf GitHub.</p>
      <div class="mt-8 grid gap-6 sm:grid-cols-2">
        <GameCard v-for="game in games" :key="game.path" :game="game" />
      </div>
    </section>

    <section class="wrap pt-20">
      <div class="grid items-center gap-8 sm:grid-cols-[auto_1fr]">
        <NuxtImg src="/application-picture.jpg" alt="Jeremy Mercado" width="160" height="160" class="h-40 w-40 rounded-lg object-cover" />
        <div>
          <h2 class="h-section">Vom Schreiner zum Entwickler</h2>
          <p class="mt-3 max-w-2xl">
            Ich habe Schreiner gelernt, war acht Jahre bei der Marine und bin dann über eine Umschulung zum Fachinformatiker in die IT gekommen. Heute arbeite ich als Test-Engineer, die Spiele entstehen nach Feierabend.
          </p>
          <NuxtLink to="/about" class="link mt-4 inline-block">Mehr über mich</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import Clip from '~/components/content/Clip.vue'

const { data: games } = await useAsyncData('games', () => queryCollection('games').all())

usePageMeta({
  title: 'Jeremy Mercado | Spieleentwickler',
  description: 'Blackbird, ein Action-RPG in Entwicklung, und vier Arcade-Klassiker in C++ zum Herunterladen.',
  path: '/',
})
</script>
