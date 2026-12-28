<template>
  <div class="wrap max-w-3xl pt-14">
    <div class="flex flex-col gap-6 sm:flex-row sm:items-center">
      <NuxtImg src="/application-picture.jpg" alt="Jeremy Mercado" width="144" height="144" class="h-36 w-36 shrink-0 rounded-lg object-cover" />
      <div>
        <h1 class="h-page">{{ t('About me', 'Über mich') }}</h1>
        <p class="mt-3 text-xl">{{ t('I’m Jeremy, married, a father of two and a test engineer at a software company. In the evenings I make games.', 'Ich bin Jeremy, verheiratet, Vater von zwei Kindern und Test-Engineer in einem Softwarehaus. Abends baue ich Spiele.') }}</p>
      </div>
    </div>

    <section class="pt-14">
      <h2 class="h-section">{{ t('My way into tech', 'Mein Weg in die IT') }}</h2>
      <p class="mt-4">
        {{ t('After school I trained as a carpenter. Then came shift work in car parts manufacturing, a move from Bavaria to Hamburg and installation jobs all over Germany. After that I spent eight years in the German Navy.', 'Nach der Hauptschule habe ich Schreiner gelernt. Danach kamen Schichtarbeit in der Autoteile-Produktion, ein Umzug von Bayern nach Hamburg und Montagen in ganz Deutschland. Es folgten acht Jahre bei der Marine.') }}
      </p>
      <p class="mt-4">
        {{ t('Then I wanted a fresh start and retrained as a software developer. Programming hasn’t let go of me since.', 'Dann wollte ich noch einmal neu anfangen und habe eine Umschulung zum Fachinformatiker für Anwendungsentwicklung gemacht. Seitdem lässt mich das Programmieren nicht mehr los.') }}
      </p>
    </section>

    <section class="pt-14">
      <h2 class="h-section">{{ t('How I got into making games', 'Wie ich zu Spielen kam') }}</h2>
      <p class="mt-4">
        {{ t('For a long time I read a lot and tried things out, but never finished anything. So I spent a year rebuilding classics from scratch in C++ with SFML: Pong, Snake, Asteroids and Pac-Man. With what I learned, I’m now working on', 'Lange habe ich viel gelesen und ausprobiert, aber nichts fertig gemacht. Also habe ich mir ein Jahr lang Klassiker vorgenommen und sie in C++ mit SFML von Grund auf nachgebaut: Pong, Snake, Asteroids und Pac-Man. Mit diesem Wissen arbeite ich jetzt an') }} <NuxtLink :to="to('/games/blackbird')" class="link">Blackbird</NuxtLink>{{ t(', this time with an engine, so that I end up with a game and not half an engine.', ', diesmal mit einer Engine, damit am Ende ein Spiel steht und keine halbe Engine.') }}
      </p>
      <p class="mt-4">
        {{ t('When the computer is off, I go hiking with my family or read, preferably LitRPG. In Blender I make game characters as well as models for my 3D printer.', 'Wenn der Rechner aus ist, bin ich mit der Familie wandern oder lese, am liebsten LitRPG. In Blender entstehen bei mir neben Spielfiguren auch Modelle für den 3D-Drucker.') }}
      </p>
    </section>

    <section id="skills" class="pt-14">
      <h2 class="h-section">{{ t('What I work with', 'Womit ich arbeite') }}</h2>
      <dl class="mt-6 divide-y divide-line border-y border-line">
        <div v-for="skill in skills" :key="skill.area" class="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
          <dt class="font-semibold text-white">{{ skill.area }}</dt>
          <dd>{{ skill.text }}</dd>
        </div>
      </dl>
      <p class="mt-6">
        {{ t('My web projects include this site and the one for the choral society', 'Zu meinen Webprojekten gehören diese Seite und die des') }}
        <a href="https://www.gesangverein-1848.de/" class="link">{{ t('Gesangverein 1848', 'Gesangvereins 1848') }}</a>{{ t(', deliberately built without a framework.', ', bewusst ohne Framework gebaut.') }}
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t, to } = useLocale()

const skills = [
  { area: t('Programming', 'Programmieren'), text: t('C++ (SFML, CMake) and C#', 'C++ (SFML, CMake) und C#') },
  { area: t('Games', 'Spiele'), text: t('Unity, previously Godot with GDScript', 'Unity, davor Godot mit GDScript') },
  { area: '3D', text: t('Blender: modeling, retopology, texturing, rigging and animation', 'Blender: Modellieren, Retopology, Texturen, Rigging und Animation') },
  { area: 'Web', text: t('HTML, CSS, JavaScript, Vue and Nuxt', 'HTML, CSS, JavaScript, Vue und Nuxt') },
  { area: t('At work', 'Im Beruf'), text: t('Software testing, PowerShell and Azure DevOps', 'Softwaretest, PowerShell und Azure DevOps') },
  { area: t('Every day', 'Alltag'), text: t('Linux and Windows', 'Linux und Windows') },
]

usePageMeta({
  title: t('About | Jeremy Mercado', 'Über mich | Jeremy Mercado'),
  description: t('From carpentry to the navy to tech: who I am, how I got into game development and what I work with.', 'Vom Schreiner über die Marine in die IT: wer ich bin, wie ich zur Spieleentwicklung kam und womit ich arbeite.'),
  path: '/about',
})
</script>
