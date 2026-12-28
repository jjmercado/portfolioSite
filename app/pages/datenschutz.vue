<template>
  <LegalPage v-if="locale === 'de'" title="Datenschutz">
    <h2>Kurz gesagt</h2>
    <p>
      Diese Seite setzt keine Cookies, wertet keine Besuche aus und lädt keine Schriften, Bilder oder Videos von anderen Anbietern. Daten fallen nur beim Hoster an und dann, wenn du mir schreibst.
    </p>

    <h2>Verantwortlicher</h2>
    <p>
      {{ OWNER.name }}, {{ OWNER.street }}, {{ OWNER.city }}, Deutschland<br>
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
  <LegalPage v-else title="Privacy">
    <p>This is a translation. The German version applies.</p>

    <h2>In short</h2>
    <p>
      This site sets no cookies, does not track visits and loads no fonts, images or videos from other providers. Data is only collected by the hosting provider and when you write to me.
    </p>

    <h2>Controller</h2>
    <p>
      {{ OWNER.name }}, {{ OWNER.street }}, {{ OWNER.city }}, Germany<br>
      Email: <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
    </p>

    <h2>Hosting on GitHub Pages</h2>
    <p>
      This site is hosted on GitHub Pages, a service of GitHub, Inc. in the USA. When you visit, your browser transmits technically necessary data, including your IP address. According to GitHub, the IP address is logged and stored for security purposes. I have no access to these logs.
    </p>
    <p>
      The legal basis is my legitimate interest in providing this site securely and reliably (Art. 6(1)(f) GDPR). Data may be transferred to the USA. How GitHub handles data and safeguards transfers to other countries is described in the
      <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a>.
    </p>

    <h2>Storage in your browser</h2>
    <p>
      The site may store its own texts in your browser’s local storage so they don’t have to be loaded again. This contains no information about you, and none of it is sent to me. You can clear the storage in your browser at any time.
    </p>

    <h2>If you write to me</h2>
    <p>
      I process your email address and the content of your message in order to reply (Art. 6(1)(f) GDPR, or (b) for contract enquiries). My mailbox is operated by Google (Gmail), so data may be transferred to the USA here as well. See the
      <a href="https://policies.google.com/privacy?hl=en">Google Privacy Policy</a>. I delete your message once the matter is settled and no legal obligations require me to keep it.
    </p>

    <h2>Links to other sites</h2>
    <p>GitHub, LinkedIn and other sites are only linked. The respective provider processes your data only once you click a link.</p>

    <h2>Your rights</h2>
    <p>
      You have the right to access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18) and data portability (Art. 20). An email to me is enough.
    </p>
    <p>
      <strong>Right to object: where I process data on the basis of a legitimate interest, you can object at any time on grounds relating to your particular situation (Art. 21 GDPR).</strong>
    </p>
    <p>
      You can also lodge a complaint with a data protection authority (Art. 77 GDPR). The authority responsible for me is the Bayerisches Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach, Germany.
    </p>
    <p>Last updated: December 2026</p>
  </LegalPage>
</template>

<script setup lang="ts">
const { locale, t } = useLocale()

usePageMeta({
  title: t('Privacy | Jeremy Mercado', 'Datenschutz | Jeremy Mercado'),
  description: t('What data is collected when you visit this site', 'Welche Daten beim Besuch dieser Seite anfallen'),
  path: '/datenschutz',
})
useSeoMeta({ robots: 'noindex, follow' })
</script>
