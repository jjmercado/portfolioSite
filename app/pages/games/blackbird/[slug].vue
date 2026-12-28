<template>
  <article v-if="article" class="wrap max-w-3xl pt-14">
    <NuxtLink :to="to('/games/blackbird')" class="link">Blackbird</NuxtLink>
    <h1 class="mt-4 h-page">{{ article.title }}</h1>
    <p class="mt-4 text-xl">{{ article.description }}</p>
    <div class="text-page mt-8">
      <ContentRenderer :value="article" />
    </div>
    <nav class="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6" :aria-label="t('More steps', 'Weitere Schritte')">
      <NuxtLink v-if="around?.[0]" :to="around[0].path" class="link">{{ t('Previous', 'Zurück') }}: {{ around[0].title }}</NuxtLink>
      <NuxtLink v-if="around?.[1]" :to="around[1].path" class="link ml-auto">{{ t('Next', 'Weiter') }}: {{ around[1].title }}</NuxtLink>
    </nav>
  </article>
</template>

<script setup lang="ts">
const { t, to } = useLocale()
const slug = useRoute().params.slug as string
const path = `/games/blackbird/${slug}`
const localPath = to(path)
const collection = t('blackbirdEn', 'blackbirdDe')

const { data: article } = await useAsyncData(localPath, () => queryCollection(collection).path(localPath).first())
if (!article.value) throw createError({ statusCode: 404, statusMessage: t('Page not found', 'Seite nicht gefunden'), fatal: true })

const { data: around } = await useAsyncData(`${localPath}-around`, () =>
  queryCollectionItemSurroundings(collection, localPath).order('step', 'ASC'))

usePageMeta({
  title: `${article.value.title} | Blackbird`,
  description: article.value.description,
  path,
  image: article.value.image,
})
</script>
