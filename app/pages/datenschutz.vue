<template>
  <LegalPage title="Datenschutz">
    <h2>Kurz gesagt</h2>
    <p>
      Diese Seite setzt keine Cookies, wertet keine Besuche aus und lädt keine Schriften, Bilder oder Videos von anderen Anbietern. Daten fallen nur beim Hoster an und dann, wenn du mir schreibst.
    </p>

    <h2>Verantwortlicher</h2>
    <p>
      {{ OWNER.name }}, {{ OWNER.street }}, {{ OWNER.city }}, {{ OWNER.country }}<br>
      E-Mail: <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
    </p>

    <h2>Hosting bei GitHub Pages</h2>
    <p>
      Die Seite liegt bei GitHub Pages, einem Dienst der GitHub, Inc. in den USA. Beim Aufruf überträgt dein Browser technisch notwendige Daten, darunter deine IP-Adresse. GitHub protokolliert und speichert die IP-Adresse nach eigenen Angaben aus Sicherheitsgründen. Ich selbst habe keinen Zugriff auf diese Protokolle.
    </p>
    <p>
      Rechtsgrundlage ist mein berechtigtes Interesse, die Seite sicher und zuverlässig anzubieten (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA gelangen. Wie GitHub mit Daten umgeht und wie es Übermittlungen in andere Länder absichert, steht in der
      <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.
    </p>

    <h2>Speicher in deinem Browser</h2>
    <p>
      Die Technik der Seite kann ihre eigenen Texte im lokalen Speicher deines Browsers ablegen, damit sie nicht erneut geladen werden müssen. Darin stehen keine Angaben über dich, und nichts davon wird an mich übertragen. Du kannst den Speicher jederzeit in deinem Browser leeren.
    </p>

    <h2>Wenn du mir schreibst</h2>
    <p>
      Ich verarbeite deine E-Mail-Adresse und den Inhalt deiner Nachricht, um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO, bei Vertragsanfragen lit. b). Mein Postfach wird von Google (Gmail) betrieben, auch dabei können Daten in die USA gelangen. Mehr dazu in der
      <a href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von Google</a>. Ich lösche deine Nachricht, sobald sie erledigt ist und keine gesetzlichen Pflichten entgegenstehen.
    </p>

    <h2>Links zu anderen Seiten</h2>
    <p>GitHub, LinkedIn und andere Seiten sind nur verlinkt. Erst wenn du einen Link anklickst, verarbeitet der jeweilige Anbieter Daten von dir.</p>

    <h2>Deine Rechte</h2>
    <p>
      Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine E-Mail an mich genügt.
    </p>
    <p>
      <strong>Widerspruchsrecht: Verarbeite ich Daten aufgrund eines berechtigten Interesses, kannst du dem aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).</strong>
    </p>
    <p>
      Außerdem kannst du dich bei einer Datenschutzaufsicht beschweren (Art. 77 DSGVO). Für mich zuständig ist das Bayerische Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach.
    </p>
    <p>Stand: Dezember 2026</p>
  </LegalPage>
</template>

<script setup lang="ts">
usePageMeta({
  title: 'Datenschutz | Jeremy Mercado',
  description: 'Welche Daten beim Besuch dieser Seite anfallen',
  path: '/datenschutz',
})
useSeoMeta({ robots: 'noindex, follow' })
</script>
