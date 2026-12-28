<template>
  <div>
    <div class="wrap pt-14">
      <h1 class="h-page">Blackbird</h1>
      <p class="mt-4 max-w-2xl text-xl">
        Ein High-Power-Fantasy-Rollenspiel mit mächtigen Fähigkeiten, Fabelwesen und einem Drachen. So gebaut, dass sich auch ein kurzer Abend lohnt.
      </p>
      <p class="mt-4 text-base">Prototyp in Entwicklung, gebaut mit Unity (C#) und Blender für PC und Smartphone. Noch nicht veröffentlicht.</p>
      <video
        controls
        playsinline
        preload="none"
        :src="asset('/games/blackbird/videos/trailer.mp4')"
        :poster="asset('/games/blackbird/images/trailer.jpg')"
        aria-label="Trailer zu Blackbird mit Ton, gut eine Minute lang"
        class="mt-8 aspect-video w-full rounded-xl bg-black"
      />
      <div class="mt-6 max-w-2xl rounded-lg border border-line bg-panel p-5">
        <h2 class="text-2xl">Zu den Modellen und Animationen</h2>
        <p class="mt-2">
          Die aktuellen Modelle und Animationen sind KI-generiert. Sie sind Platzhalter, mit denen ich ein Gesamtbild für das Spiel entwickle. Ich überarbeite sie gerade alle und tausche sie nach und nach aus.
        </p>
      </div>
    </div>

    <section class="wrap pt-20">
      <h2 class="h-section">Die Idee</h2>
      <div class="mt-4 grid gap-4 md:grid-cols-2 md:gap-10">
        <p>
          Ich mag die Welten von World of Warcraft, das übertriebene Design von Eudemons Online und die schnellen Kämpfe aus Cabal. Mit Familie und Job fehlt mir aber die Zeit für endloses Grinden. In Blackbird stecke ich deshalb die Elemente, die mir an solchen Spielen Spaß machen. Ein MMO wird es nicht.
        </p>
        <p>
          Künstliche Schranken gibt es dabei nicht. Wer sich früh in ein gefährliches Gebiet traut, darf dort auch seltene Materialien mitnehmen. Messen kannst du dich lokal in der Arena. Vielleicht geht das später auch gegen andere, wenn es einmal einen Server dafür gibt.
        </p>
      </div>
    </section>

    <section class="wrap space-y-14 pt-20" aria-label="Was schon im Spiel steckt">
      <div v-for="feature in features" :key="feature.clip" class="grid items-center gap-6 md:grid-cols-[3fr_2fr] md:gap-10">
        <Clip :src="`/games/blackbird/videos/${feature.clip}.mp4`" :poster="`/games/blackbird/images/${feature.clip}.jpg`" :label="feature.label" fill frame-class="aspect-video rounded-lg bg-black" />
        <div>
          <h2 class="h-section">{{ feature.name }}</h2>
          <p class="mt-3">{{ feature.text }}</p>
        </div>
      </div>
    </section>

    <section class="wrap pt-20">
      <h2 class="h-section">So hat sich der Held verändert</h2>
      <div class="mt-8 grid gap-6 grid-cols-2 lg:grid-cols-4">
        <figure v-for="step in evolution" :key="step.image">
          <img :src="asset(step.image)" :alt="step.alt" loading="lazy" class="aspect-square w-full rounded-lg bg-panel object-cover">
          <figcaption class="mt-3 text-base">{{ step.text }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="wrap pt-20">
      <h2 class="h-section">Wie eine Figur ins Spiel kommt</h2>
      <p class="mt-3 max-w-2xl">Fünf Schritte vom fertigen Sculpt bis zur Animation, gezeigt an meinem eigenen Krieger aus Blender. Mit den Fehlern, die mich unterwegs aufgehalten haben.</p>
      <ol class="mt-6 divide-y divide-line border-y border-line">
        <li v-for="(article, i) in articles" :key="article.path">
          <NuxtLink :to="article.path" class="group flex gap-5 py-5">
            <span class="w-5 shrink-0 font-display text-2xl leading-7 text-gold" aria-hidden="true">{{ i + 1 }}</span>
            <span>
              <span class="block text-lg font-semibold text-white group-hover:text-gold">{{ article.title }}</span>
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
  {
    clip: 'ruestungen',
    name: 'Rüstungssets',
    text: 'Jedes Set bringt eigene Fähigkeiten mit. Mal steht der Boden in Flammen, mal wachsen Kristalle aus ihm. Wer die Rüstung wechselt, kämpft also auch anders.',
    label: 'Die Spielfigur kämpft mit Feuer, dunklen Kristallen und Eis gegen Gruppen von Gegnern',
  },
  {
    clip: 'begleiter',
    name: 'Begleiter',
    text: 'Fabelwesen wie Wolpertinger, Leshy und Nue ziehen mit dir durch die Welt. Zwei davon kannst du gleichzeitig beschwören. Neue bekommst du über Seelensteine, die Alpha-Tiere manchmal zurücklassen.',
    label: 'Zwei Fabelwesen folgen der Spielfigur durch das Dorf',
  },
  {
    clip: 'drache',
    name: 'Der Drache',
    text: 'Wer zu lange rastet, bekommt Besuch.',
    label: 'Ein Drache landet auf einem Hügel und greift die Spielfigur an',
  },
  {
    clip: 'handy',
    name: 'Auch auf dem Handy',
    text: 'Blackbird läuft auf dem PC und auf dem Smartphone. Diese Szenen sind auf einem echten Gerät aufgenommen, mit eigener Touch-Steuerung.',
    label: 'Blackbird auf einem Smartphone mit Steuerung per Touch',
  },
]

const evolution = [
  { image: '/games/blackbird/images/firstCharacter.png', alt: 'Schlichte Figur mit leuchtend blauem Schwert', text: 'Der erste Versuch. Hier ging es nur darum, eine Figur überhaupt ins Spiel zu bekommen.' },
  { image: '/games/blackbird/images/secondCharacter.png', alt: 'Kleine Figur mit rotem Helm und großem Schwert', text: 'Zweiter Entwurf, deutlich mehr Chibi: großer Helm, kurze Beine.' },
  { image: '/games/blackbird/images/texturing/texturing_result.png', alt: 'Ritter in dunkler Rüstung neben seinem Schwert', text: 'Eine schlankere Mischung aus beiden, mit fertiger Rüstung und Texturen.' },
  { image: '/games/blackbird/images/heldAktuell.jpg', alt: 'Gehörnter Held in dunkler Rüstung im Dorf', text: 'Der aktuelle Platzhalter im Spiel, KI-generiert. Auch ihn ersetze ich noch.' },
]

usePageMeta({
  title: 'Blackbird, ein Action-RPG in Entwicklung | Jeremy Mercado',
  description: 'Trailer und Einblicke: ein High-Power-Fantasy-Rollenspiel für PC und Smartphone, gebaut mit Unity und Blender. Dazu, wie die Hauptfigur entstanden ist.',
  path: '/games/blackbird',
})
</script>
