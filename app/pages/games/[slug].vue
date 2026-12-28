<template>
  <div v-if="game" class="wrap max-w-3xl pt-14">
    <h1 class="text-4xl font-bold tracking-tight">{{ game.title }}</h1>
    <p class="mt-4 text-lg">{{ game.description }}</p>

    <Clip :src="game.meta.video" :poster="game.meta.image" :label="`Spielszene aus ${game.title}`" class="mt-8" />

    <div class="mt-8 flex flex-wrap gap-3">
      <a :href="asset(game.meta.downloads.windows)" download class="btn">Für Windows laden</a>
      <a :href="asset(game.meta.downloads.linux)" download class="btn">Für Linux laden</a>
      <a :href="game.meta.githubLink" class="btn-quiet">Quellcode auf GitHub</a>
    </div>
    <p class="mt-4 text-sm">{{ game.meta.language }} mit {{ game.meta.framework }}, gebaut mit {{ game.meta.buildsystem }}. Entwicklungszeit: {{ game.meta.devtime }}.</p>

    <div class="prose prose-invert mt-10 max-w-none">
      <ContentRenderer :value="game" />
    </div>

    <NuxtLink to="/games" class="link mt-12 inline-block">Alle Projekte</NuxtLink>
  </div>
</template>

<script setup lang="ts">
import Clip from '~/components/content/Clip.vue'

const slug = useRoute().params.slug as string
const { data: game } = await useAsyncData(`game-${slug}`, () => queryCollection('games').path(`/games/${slug}`).first())
if (!game.value) throw createError({ statusCode: 404, statusMessage: 'Spiel nicht gefunden', fatal: true })

usePageMeta({
  title: `${game.value.title} in C++ | Jeremy Mercado`,
  description: game.value.description,
  path: `/games/${slug}`,
  image: game.value.meta.image,
})
</script>
