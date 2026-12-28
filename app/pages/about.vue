<template>
  <div class="wrap max-w-3xl pt-14">
    <div class="flex flex-col gap-6 sm:flex-row sm:items-center">
      <NuxtImg src="/application-picture.jpg" alt="Jeremy Mercado" width="144" height="144" class="h-36 w-36 shrink-0 rounded-lg object-cover" />
      <div>
        <h1 class="text-4xl font-bold tracking-tight">Über mich</h1>
        <p class="mt-3 text-lg">Ich bin Jeremy, verheiratet, Vater von zwei Kindern und Test-Engineer in einem Softwarehaus. Abends baue ich Spiele.</p>
      </div>
    </div>

    <section class="pt-14">
      <h2 class="h-section">Mein Weg in die IT</h2>
      <p class="mt-4">
        Nach der Hauptschule habe ich Schreiner gelernt. Danach kamen Schichtarbeit in der Autoteile-Produktion, ein Umzug von Bayern nach Hamburg und Montagen in ganz Deutschland. Es folgten acht Jahre bei der Marine.
      </p>
      <p class="mt-4">
        Dann wollte ich noch einmal neu anfangen und habe eine Umschulung zum Fachinformatiker für Anwendungsentwicklung gemacht. Seitdem lässt mich das Programmieren nicht mehr los.
      </p>
    </section>

    <section class="pt-14">
      <h2 class="h-section">Wie ich zu Spielen kam</h2>
      <p class="mt-4">
        Lange habe ich viel gelesen und ausprobiert, aber nichts fertig gemacht. Also habe ich mir ein Jahr lang Klassiker vorgenommen und sie in C++ mit SFML von Grund auf nachgebaut: Pong, Snake, Asteroids und Pac-Man. Mit diesem Wissen arbeite ich jetzt an <NuxtLink to="/games/blackbird" class="link">Blackbird</NuxtLink>, diesmal mit einer Engine, damit am Ende ein Spiel steht und keine halbe Engine.
      </p>
      <p class="mt-4">
        Wenn der Rechner aus ist, bin ich mit der Familie wandern oder lese, am liebsten LitRPG. In Blender entstehen bei mir neben Spielfiguren auch Modelle für den 3D-Drucker.
      </p>
    </section>

    <section id="skills" class="pt-14">
      <h2 class="h-section">Womit ich arbeite</h2>
      <dl class="mt-6 divide-y divide-line border-y border-line">
        <div v-for="skill in skills" :key="skill.area" class="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
          <dt class="font-semibold text-white">{{ skill.area }}</dt>
          <dd>{{ skill.text }}</dd>
        </div>
      </dl>
      <p class="mt-6">
        Zu meinen Webprojekten gehören diese Seite und die des
        <a href="https://www.gesangverein-1848.de/" class="link">Gesangvereins 1848</a>, bewusst ohne Framework gebaut.
      </p>
    </section>
  </div>
</template>

<script setup lang="ts">
const skills = [
  { area: 'Programmieren', text: 'C++ (SFML, CMake) und C#' },
  { area: 'Spiele', text: 'Unity, davor Godot mit GDScript' },
  { area: '3D', text: 'Blender: Modellieren, Retopology, Texturen, Rigging und Animation' },
  { area: 'Web', text: 'HTML, CSS, JavaScript, Vue und Nuxt' },
  { area: 'Im Beruf', text: 'Softwaretest, PowerShell und Azure DevOps' },
  { area: 'Alltag', text: 'Git, Linux und Windows' },
]

usePageMeta({
  title: 'Über mich | Jeremy Mercado',
  description: 'Vom Schreiner über die Marine in die IT: wer ich bin, wie ich zur Spieleentwicklung kam und womit ich arbeite.',
  path: '/about',
})
</script>
