<template>
  <article class="flex flex-col overflow-hidden rounded-lg border border-line bg-panel">
    <Clip :src="game.meta.video" :poster="game.meta.image" :label="t(`Gameplay from ${game.title}`, `Spielszene aus ${game.title}`)" fill frame-class="aspect-[4/3] bg-black" />
    <div class="flex flex-1 flex-col p-5">
      <h3 class="text-xl font-bold">
        <NuxtLink :to="game.path" class="hover:text-gold">{{ game.title }}</NuxtLink>
      </h3>
      <p class="mb-4 mt-2 flex-1">{{ game.description }}</p>
      <NuxtLink :to="game.path" class="link" :aria-label="t(`View ${game.title}`, `${game.title} ansehen`)">{{ t('View and download', 'Ansehen und herunterladen') }}</NuxtLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { GamesEnCollectionItem } from '@nuxt/content'
import Clip from './content/Clip.vue'

const { t } = useLocale()
defineProps<{ game: GamesEnCollectionItem }>()
</script>
