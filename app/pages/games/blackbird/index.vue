<template>
  <div>
    <div class="wrap pt-14">
      <h1 class="h-page">Blackbird</h1>
      <p class="mt-4 max-w-2xl text-xl">
        {{ t('A high-power fantasy RPG with mighty abilities, mythical creatures and a dragon. Built so that even a short evening is worth it.', 'Ein High-Power-Fantasy-Rollenspiel mit mächtigen Fähigkeiten, Fabelwesen und einem Drachen. So gebaut, dass sich auch ein kurzer Abend lohnt.') }}
      </p>
      <p class="mt-4 text-base">{{ t('Prototype in development, built with Unity (C#) and Blender for PC and mobile. Not released yet.', 'Prototyp in Entwicklung, gebaut mit Unity (C#) und Blender für PC und Smartphone. Noch nicht veröffentlicht.') }}</p>
      <video
        controls
        playsinline
        preload="none"
        :src="asset('/games/blackbird/videos/trailer.mp4')"
        :poster="asset('/games/blackbird/images/trailer.jpg')"
        :aria-label="t('Blackbird trailer with sound, just over a minute long', 'Trailer zu Blackbird mit Ton, gut eine Minute lang')"
        class="mt-8 aspect-video w-full rounded-xl bg-black"
      />
      <p v-if="locale === 'en'" class="mt-3 text-base">The titles in the videos are still in German.</p>
      <div class="mt-6 max-w-2xl rounded-lg border border-line bg-panel p-5">
        <h2 class="text-2xl">{{ t('About the models and animations', 'Zu den Modellen und Animationen') }}</h2>
        <p class="mt-2">
          {{ t('The current models and animations are AI-generated. They are placeholders that help me develop an overall picture of the game. I’m reworking all of them and replacing them step by step.', 'Die aktuellen Modelle und Animationen sind KI-generiert. Sie sind Platzhalter, mit denen ich ein Gesamtbild für das Spiel entwickle. Ich überarbeite sie gerade alle und tausche sie nach und nach aus.') }}
        </p>
      </div>
    </div>

    <section class="wrap pt-20">
      <h2 class="h-section">{{ t('The idea', 'Die Idee') }}</h2>
      <div class="mt-4 grid gap-4 md:grid-cols-2 md:gap-10">
        <p>
          {{ t('I love the worlds of World of Warcraft, the over-the-top design of Eudemons Online and the fast combat of Cabal. But with a family and a job, I don’t have time for endless grinding. So I’m putting the parts I enjoy in those games into Blackbird. It won’t be an MMO.', 'Ich mag die Welten von World of Warcraft, das übertriebene Design von Eudemons Online und die schnellen Kämpfe aus Cabal. Mit Familie und Job fehlt mir aber die Zeit für endloses Grinden. In Blackbird stecke ich deshalb die Elemente, die mir an solchen Spielen Spaß machen. Ein MMO wird es nicht.') }}
        </p>
        <p>
          {{ t('There are no artificial barriers. If you dare to enter a dangerous area early, you get to keep the rare materials you find there.', 'Künstliche Schranken gibt es dabei nicht. Wer sich früh in ein gefährliches Gebiet traut, darf dort auch seltene Materialien mitnehmen.') }}
        </p>
      </div>
    </section>

    <section class="wrap space-y-14 pt-20" :aria-label="t('What is already in the game', 'Was schon im Spiel steckt')">
      <div v-for="feature in features" :key="feature.clip" class="grid items-center gap-6 md:grid-cols-[3fr_2fr] md:gap-10">
        <Clip :src="`/games/blackbird/videos/${feature.clip}.mp4`" :poster="`/games/blackbird/images/${feature.clip}.jpg`" :label="feature.label" fill frame-class="aspect-video rounded-lg bg-black" />
        <div>
          <h2 class="h-section">{{ feature.name }}</h2>
          <p class="mt-3">{{ feature.text }}</p>
        </div>
      </div>
    </section>

    <section class="wrap pt-20">
      <h2 class="h-section">{{ t('How the hero has changed', 'So hat sich der Held verändert') }}</h2>
      <div class="mt-8 grid gap-6 grid-cols-2 lg:grid-cols-4">
        <figure v-for="step in evolution" :key="step.image">
          <img :src="asset(step.image)" :alt="step.alt" loading="lazy" class="aspect-square w-full rounded-lg bg-panel object-cover">
          <figcaption class="mt-3 text-base">{{ step.text }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="wrap pt-20">
      <h2 class="h-section">{{ t('How a character gets into the game', 'Wie eine Figur ins Spiel kommt') }}</h2>
      <p class="mt-3 max-w-2xl">{{ t('Five steps from the finished sculpt to animation, shown on my own warrior made in Blender. Including the mistakes that held me up along the way.', 'Fünf Schritte vom fertigen Sculpt bis zur Animation, gezeigt an meinem eigenen Krieger aus Blender. Mit den Fehlern, die mich unterwegs aufgehalten haben.') }}</p>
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

const { locale, t } = useLocale()
const { data: articles } = await useAsyncData(t('articles-en', 'articles-de'), () =>
  queryCollection(t('blackbirdEn', 'blackbirdDe')).order('step', 'ASC').all())

const features = [
  {
    clip: 'ruestungen',
    name: t('Armor sets', 'Rüstungssets'),
    text: t('Every set comes with its own abilities. One sets the ground on fire, another makes crystals grow out of it. Change your armor and you change how you fight.', 'Jedes Set bringt eigene Fähigkeiten mit. Mal steht der Boden in Flammen, mal wachsen Kristalle aus ihm. Wer die Rüstung wechselt, kämpft also auch anders.'),
    label: t('The hero fights groups of enemies with fire, dark crystals and ice', 'Die Spielfigur kämpft mit Feuer, dunklen Kristallen und Eis gegen Gruppen von Gegnern'),
  },
  {
    clip: 'begleiter',
    name: t('Companions', 'Begleiter'),
    text: t('Mythical creatures like the Wolpertinger, Leshy and Nue travel the world with you. You can summon two at a time. New ones come from soul stones, which alpha creatures sometimes leave behind.', 'Fabelwesen wie Wolpertinger, Leshy und Nue ziehen mit dir durch die Welt. Zwei davon kannst du gleichzeitig beschwören. Neue bekommst du über Seelensteine, die Alpha-Tiere manchmal zurücklassen.'),
    label: t('Two mythical creatures follow the hero through the village', 'Zwei Fabelwesen folgen der Spielfigur durch das Dorf'),
  },
  {
    clip: 'drache',
    name: t('The dragon', 'Der Drache'),
    text: t('Rest too long and you’ll get a visitor.', 'Wer zu lange rastet, bekommt Besuch.'),
    label: t('A dragon lands on a hill and attacks the hero', 'Ein Drache landet auf einem Hügel und greift die Spielfigur an'),
  },
  {
    clip: 'handy',
    name: t('On your phone, too', 'Auch auf dem Handy'),
    text: t('Blackbird runs on PC and on mobile. These scenes were recorded on a real device, with dedicated touch controls.', 'Blackbird läuft auf dem PC und auf dem Smartphone. Diese Szenen sind auf einem echten Gerät aufgenommen, mit eigener Touch-Steuerung.'),
    label: t('Blackbird on a smartphone with touch controls', 'Blackbird auf einem Smartphone mit Steuerung per Touch'),
  },
]

const evolution = [
  { image: '/games/blackbird/images/firstCharacter.png', alt: t('Plain character with a glowing blue sword', 'Schlichte Figur mit leuchtend blauem Schwert'), text: t('The first attempt. The only goal was to get a character into the game at all.', 'Der erste Versuch. Hier ging es nur darum, eine Figur überhaupt ins Spiel zu bekommen.') },
  { image: '/games/blackbird/images/secondCharacter.png', alt: t('Small character with a red helmet and a big sword', 'Kleine Figur mit rotem Helm und großem Schwert'), text: t('Second design, much more chibi: big helmet, short legs.', 'Zweiter Entwurf, deutlich mehr Chibi: großer Helm, kurze Beine.') },
  { image: '/games/blackbird/images/texturing/texturing_result.png', alt: t('Knight in dark armor next to his sword', 'Ritter in dunkler Rüstung neben seinem Schwert'), text: t('A slimmer mix of the two, with finished armor and textures.', 'Eine schlankere Mischung aus beiden, mit fertiger Rüstung und Texturen.') },
  { image: '/games/blackbird/images/heldAktuell.jpg', alt: t('Horned hero in dark armor in the village', 'Gehörnter Held in dunkler Rüstung im Dorf'), text: t('The current placeholder in the game, AI-generated. I’ll be replacing this one, too.', 'Der aktuelle Platzhalter im Spiel, KI-generiert. Auch ihn ersetze ich noch.') },
]

usePageMeta({
  title: t('Blackbird, an action RPG in development | Jeremy Mercado', 'Blackbird, ein Action-RPG in Entwicklung | Jeremy Mercado'),
  description: t('Trailer and insights: a high-power fantasy RPG for PC and mobile, built with Unity and Blender. Plus how the main character was made.', 'Trailer und Einblicke: ein High-Power-Fantasy-Rollenspiel für PC und Smartphone, gebaut mit Unity und Blender. Dazu, wie die Hauptfigur entstanden ist.'),
  path: '/games/blackbird',
})
</script>
