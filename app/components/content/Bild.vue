<template>
  <figure class="not-prose my-8">
    <img :src="asset(src)" :alt="alt" loading="lazy" class="max-h-[75vh] rounded-lg">
    <figcaption v-if="caption" class="mt-3 text-base text-mist">{{ caption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
defineProps<{ src: string; alt: string; caption?: string }>()
</script>
