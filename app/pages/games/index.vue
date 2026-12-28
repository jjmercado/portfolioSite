<template>
  <div class="wrap pt-14">
    <h1 class="h-page">Projekte</h1>

    <section class="mt-10 grid overflow-hidden rounded-xl border border-line bg-panel md:grid-cols-2">
      <Clip src="/games/blackbird/videos/teaser.mp4" poster="/games/blackbird/images/teaser.jpg" label="Szenen aus Blackbird: das Dorf, Kämpfe mit Feuer und Kristallen und ein Drache" fill frame-class="aspect-video h-full bg-black" class="h-full" />
      <div class="p-6 sm:p-8">
        <h2 class="h-section">Blackbird</h2>
        <p class="mt-3">Mein Hauptprojekt: ein High-Power-Fantasy-Rollenspiel, gebaut mit Unity und Blender. Darin steckt, was mir an anderen Spielen Spaß macht.</p>
        <NuxtLink to="/games/blackbird" class="btn mt-6">Blackbird ansehen</NuxtLink>
      </div>
    </section>

    <section class="pt-16">
      <h2 class="h-section">Klassiker in C++</h2>
      <div class="mt-8 grid gap-6 sm:grid-cols-2">
        <GameCard v-for="game in games" :key="game.path" :game="game" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import Clip from '~/components/content/Clip.vue'

const { data: games } = await useAsyncData('games', () => queryCollection('games').all())

usePageMeta({
  title: 'Projekte | Jeremy Mercado',
  description: 'Das Action-RPG Blackbird sowie Asteroids, Pac-Man, Pong und Snake in C++ mit SFML.',
  path: '/games',
})
</script>
