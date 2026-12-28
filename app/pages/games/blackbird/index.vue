<template>
  <div>
    <div class="wrap pt-14">
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Blackbird</h1>
      <p class="mt-4 max-w-2xl text-lg">
        Ein Singleplayer-Action-RPG, das deine Zeit respektiert: Dungeons, Handwerk und Ausrüstung wie in einem MMO, aber so gebaut, dass sich auch ein kurzer Abend lohnt.
      </p>
      <p class="mt-4 text-sm">In Entwicklung mit Unity (C#) und Blender. Noch nicht spielbar veröffentlicht. Die Aufnahmen zeigen einen frühen Stand, das Spiel ist inzwischen weiter.</p>
      <Clip src="/games/blackbird/videos/dorf.mp4" poster="/games/blackbird/images/dorf.jpg" label="Die Spielfigur läuft durch das Dorf" fill frame-class="mt-8 aspect-video rounded-xl bg-black" />
    </div>

    <section class="wrap grid gap-10 pt-20 md:grid-cols-2">
      <div>
        <h2 class="h-section">Die Idee</h2>
        <p class="mt-4">
          Ich mag die Welten von World of Warcraft, das übertriebene Design von Eudemons Online und die schnellen Kämpfe aus Cabal. Mit Familie und Job fehlt mir aber die Zeit für endloses Grinden. Blackbird soll das Beste daraus in ein Spiel für eine Person packen.
        </p>
        <p class="mt-4">
          Künstliche Schranken gibt es dabei nicht. Wer sich früh in ein gefährliches Gebiet traut, darf dort auch seltene Materialien mitnehmen.
        </p>
      </div>
      <div>
        <h2 class="h-section">Was schon im Spiel steckt</h2>
        <ul class="mt-4 space-y-3">
          <li v-for="feature in features" :key="feature.name"><strong class="text-white">{{ feature.name }}:</strong> {{ feature.text }}</li>
        </ul>
      </div>
    </section>

    <section class="wrap pt-20">
      <Clip src="/games/blackbird/videos/kampf.mp4" poster="/games/blackbird/images/kampf.jpg" label="Die Spielfigur greift im Wald mit Schwertwellen an" caption="Schwertangriffe im Wald." />
    </section>

    <section class="wrap pt-12">
      <h2 class="h-section">So hat sich der Held verändert</h2>
      <div class="mt-8 grid gap-6 sm:grid-cols-3">
        <figure v-for="step in evolution" :key="step.image">
          <img :src="asset(step.image)" :alt="step.alt" loading="lazy" class="aspect-square w-full rounded-lg bg-panel object-cover">
          <figcaption class="mt-3 text-sm">{{ step.text }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="wrap pt-20">
      <h2 class="h-section">Wie eine Figur ins Spiel kommt</h2>
      <p class="mt-3 max-w-2xl">Fünf Schritte vom fertigen Sculpt bis zur Animation, mit den Fehlern, die mich unterwegs aufgehalten haben.</p>
      <ol class="mt-6 divide-y divide-line border-y border-line">
        <li v-for="(article, i) in articles" :key="article.path">
          <NuxtLink :to="article.path" class="group flex gap-5 py-5">
            <span class="w-5 shrink-0 text-xl font-bold text-violet-300" aria-hidden="true">{{ i + 1 }}</span>
            <span>
              <span class="block text-lg font-semibold text-white group-hover:text-violet-300">{{ article.title }}</span>
              <span class="mt-1 block">{{ article.description }}</span>
            </span>
          </NuxtLink>
        </li>
      </ol>
    </section>
  </div>
</template>

<script setup lang="ts">
import Clip from '~/components/content/Clip.vue'

const { data: articles } = await useAsyncData('blackbird-articles', () =>
  queryCollection('blackbird').order('step', 'ASC').all())

const features = [
  { name: 'Spielwelt', text: 'ein Dorf mit Umland, in dem Hasen vor dir davonhoppeln' },
  { name: 'Kampf', text: 'Gegner entdecken dich, verfolgen dich und greifen an' },
  { name: 'Handwerk', text: 'Waffen und Rüstung aufwerten, Schriftrollen und Tränke herstellen' },
  { name: 'Inventar', text: 'Ausrüstung und Materialien sammeln, vergleichen und anlegen' },
]

const evolution = [
  { image: '/games/blackbird/images/firstCharacter.png', alt: 'Schlichte Figur mit leuchtend blauem Schwert', text: 'Der erste Versuch. Hier ging es nur darum, eine Figur überhaupt ins Spiel zu bekommen.' },
  { image: '/games/blackbird/images/secondCharacter.png', alt: 'Kleine Figur mit rotem Helm und großem Schwert', text: 'Zweiter Entwurf, deutlich mehr Chibi: großer Helm, kurze Beine.' },
  { image: '/games/blackbird/images/texturing/texturing_result.png', alt: 'Ritter in dunkler Rüstung neben seinem Schwert', text: 'Eine schlankere Mischung aus beiden, mit fertiger Rüstung und Texturen.' },
]

usePageMeta({
  title: 'Blackbird, ein Action-RPG in Entwicklung | Jeremy Mercado',
  description: 'Ein Singleplayer-Action-RPG im Stil der alten MMOs, gebaut mit Unity und Blender. Mit Einblicken, wie die Hauptfigur entstanden ist.',
  path: '/games/blackbird',
})
</script>
