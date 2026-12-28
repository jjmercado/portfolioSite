<template>
  <article v-if="article" class="wrap max-w-3xl pt-14">
    <NuxtLink to="/games/blackbird" class="link">Blackbird</NuxtLink>
    <h1 class="mt-4 text-4xl font-bold tracking-tight">{{ article.title }}</h1>
    <p class="mt-4 text-lg">{{ article.description }}</p>
    <div class="prose prose-invert mt-8 max-w-none">
      <ContentRenderer :value="article" />
    </div>
    <nav class="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6" aria-label="Weitere Schritte">
      <NuxtLink v-if="around?.[0]" :to="around[0].path" class="link">Zurück: {{ around[0].title }}</NuxtLink>
      <NuxtLink v-if="around?.[1]" :to="around[1].path" class="link ml-auto">Weiter: {{ around[1].title }}</NuxtLink>
    </nav>
  </article>
</template>

<script setup lang="ts">
const slug = useRoute().params.slug as string
const path = `/games/blackbird/${slug}`

const { data: article } = await useAsyncData(path, () => queryCollection('blackbird').path(path).first())
if (!article.value) throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })

const { data: around } = await useAsyncData(`${path}-around`, () =>
  queryCollectionItemSurroundings('blackbird', path).order('step', 'ASC'))

usePageMeta({
  title: `${article.value.title} | Blackbird`,
  description: article.value.description,
  path,
  image: article.value.image,
})
</script>
