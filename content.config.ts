import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    // "So entsteht es"-Artikel: zeitlos, sortiert nach Arbeitsschritt statt nach Datum
    blackbird: defineCollection({
      type: 'page',
      source: { include: 'blackbird/*.md', prefix: '/games/blackbird' },
      schema: z.object({
        step: z.number(),
        image: z.string(),
      }),
    }),
    games: defineCollection({
      type: 'page',
      source: 'games/*.md',
    }),
  },
})
