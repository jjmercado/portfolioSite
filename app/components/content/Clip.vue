<template>
  <figure class="not-prose" :class="caption ? 'my-8' : ''">
    <div class="relative overflow-hidden" :class="frame">
      <video
        ref="video"
        :src="asset(src)"
        :poster="poster ? asset(poster) : undefined"
        :aria-label="label || caption"
        loop
        muted
        playsinline
        preload="metadata"
        class="block w-full"
        :class="fill ? 'h-full object-cover' : 'max-h-[75vh] object-contain'"
        @play="playing = true"
        @pause="playing = false"
      />
      <button
        type="button"
        class="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
        :aria-label="playing ? t('Pause video', 'Video anhalten') : t('Play video', 'Video abspielen')"
        @click="toggle"
      >
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path v-if="playing" d="M7 5h4v14H7zM13 5h4v14h-4z" />
          <path v-else d="M8 5v14l11-7z" />
        </svg>
      </button>
    </div>
    <figcaption v-if="caption" class="mt-3 text-base text-mist">{{ caption }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
const props = defineProps<{
  src: string
  poster?: string
  label?: string
  caption?: string
  /** Füllt den Rahmen und schneidet Überstehendes ab (Karten) */
  fill?: boolean
  frameClass?: string
}>()

const { t } = useLocale()
const frame = computed(() => props.frameClass ?? 'rounded-lg bg-black')
const video = ref<HTMLVideoElement>()
const playing = ref(false)
let stoppedByUser = false
let observer: IntersectionObserver | undefined

const play = () => video.value?.play().catch(() => {})

const toggle = () => {
  stoppedByUser = playing.value
  if (playing.value) video.value?.pause()
  else play()
}

// Spielt nur, solange das Video zu sehen ist: läuft so auch am Handy, wo es kein Hover gibt.
onMounted(() => {
  if (!video.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting && !stoppedByUser) play()
    else video.value?.pause()
  }, { threshold: 0.35 })
  observer.observe(video.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
