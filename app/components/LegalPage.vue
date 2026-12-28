<template>
  <article class="wrap max-w-3xl pt-14">
    <h1 class="text-4xl font-bold tracking-tight">{{ title }}</h1>
    <div class="prose prose-invert mt-8 max-w-none">
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>
