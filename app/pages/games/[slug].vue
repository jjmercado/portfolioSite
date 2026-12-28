<template>
  <div v-if="game" class="wrap max-w-3xl pt-14">
    <h1 class="h-page">{{ game.title }}</h1>
    <p class="mt-4 text-xl">{{ game.description }}</p>

    <Clip :src="game.meta.video" :poster="game.meta.image" :label="t(`Gameplay from ${game.title}`, `Spielszene aus ${game.title}`)" class="mt-8" />

    <div class="mt-8 flex flex-wrap gap-3">
      <a :href="asset(game.meta.downloads.windows)" download class="btn">{{ t('Download for Windows', 'Für Windows laden') }}</a>
      <a :href="asset(game.meta.downloads.linux)" download class="btn">{{ t('Download for Linux', 'Für Linux laden') }}</a>
      <a :href="game.meta.githubLink" class="btn-quiet">{{ t('Source code on GitHub', 'Quellcode auf GitHub') }}</a>
    </div>
    <p class="mt-4 text-base">{{ game.meta.language }} {{ t('with', 'mit') }} {{ game.meta.framework }}, {{ t('built with', 'gebaut mit') }} {{ game.meta.buildsystem }}. {{ t('Development time', 'Entwicklungszeit') }}: {{ game.meta.devtime }}.</p>

    <div class="text-page mt-10">
      <ContentRenderer :value="game" />
    </div>

    <NuxtLink :to="to('/games')" class="link mt-12 inline-block">{{ t('All projects', 'Alle Projekte') }}</NuxtLink>
  </div>
</template>

<script setup lang="ts">
import Clip from '~/components/content/Clip.vue'

const { t, to } = useLocale()
const slug = useRoute().params.slug as string
const { data: game } = await useAsyncData(to(`/games/${slug}`), () => queryCollection(t('gamesEn', 'gamesDe')).path(to(`/games/${slug}`)).first())
if (!game.value) throw createError({ statusCode: 404, statusMessage: t('Game not found', 'Spiel nicht gefunden'), fatal: true })

usePageMeta({
  title: `${game.value.title} in C++ | Jeremy Mercado`,
  description: game.value.description,
  path: `/games/${slug}`,
  image: game.value.meta.image,
})
</script>
