<template>
  <LegalPage :title="t('Legal notice', 'Impressum')">
    <h2>{{ t('Provider', 'Anbieter') }}</h2>
    <p>
      {{ OWNER.name }}<br>
      {{ OWNER.street }}<br>
      {{ OWNER.city }}<br>
      {{ t('Germany', 'Deutschland') }}
    </p>

    <h2>{{ t('Contact', 'Kontakt') }}</h2>
    <p>
      {{ t('Phone', 'Telefon') }}: {{ OWNER.phone }}<br>
      {{ t('Email', 'E-Mail') }}: <a :href="`mailto:${CONTACT_EMAIL}`">{{ CONTACT_EMAIL }}</a>
    </p>

    <h2>{{ t('VAT', 'Umsatzsteuer') }}</h2>
    <p>{{ t('VAT identification number', 'Umsatzsteuer-Identifikationsnummer') }}: {{ OWNER.vatId }}</p>
  </LegalPage>
</template>

<script setup lang="ts">
const { t } = useLocale()

usePageMeta({
  title: t('Legal notice | Jeremy Mercado', 'Impressum | Jeremy Mercado'),
  description: t('Provider information', 'Anbieterkennzeichnung'),
  path: '/impressum',
})
useSeoMeta({ robots: 'noindex, follow' })
</script>
