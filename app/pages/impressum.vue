<template>
  <LegalPage title="Impressum">
    <h2>Anbieter</h2>
    <p>
      {{ OWNER.name }}<br>
      {{ OWNER.street }}<br>
      {{ OWNER.city }}<br>
      {{ OWNER.country }}
    </p>

    <h2>Kontakt</h2>
    <p>
      Telefon: {{ OWNER.phone }}<br>
      E-Mail: <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
    </p>

    <h2>Umsatzsteuer</h2>
    <p>Umsatzsteuer-Identifikationsnummer: {{ OWNER.vatId }}</p>
  </LegalPage>
</template>

<script setup lang="ts">
usePageMeta({
  title: 'Impressum | Jeremy Mercado',
  description: 'Anbieterkennzeichnung',
  path: '/impressum',
})
useSeoMeta({ robots: 'noindex, follow' })
</script>
