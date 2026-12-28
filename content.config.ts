import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const games = (locale: string, prefix: string) => defineCollection({
  type: 'page',
  source: { include: `${locale}/games/*.md`, prefix: `${prefix}/games` },
})

// "So entsteht es"-Artikel: zeitlos, sortiert nach Arbeitsschritt statt nach Datum
const blackbird = (locale: string, prefix: string) => defineCollection({
  type: 'page',
  source: { include: `${locale}/blackbird/*.md`, prefix: `${prefix}/games/blackbird` },
  schema: z.object({
    step: z.number(),
    image: z.string(),
  }),
})

export default defineContentConfig({
  collections: {
    gamesEn: games('en', ''),
    gamesDe: games('de', '/de'),
    blackbirdEn: blackbird('en', ''),
    blackbirdDe: blackbird('de', '/de'),
  },
})
