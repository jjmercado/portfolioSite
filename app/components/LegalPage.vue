<template>
  <article class="wrap max-w-3xl pt-14">
    <h1 class="h-page">{{ title }}</h1>
    <div class="text-page mt-8">
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>
