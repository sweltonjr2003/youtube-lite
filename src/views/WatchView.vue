<script setup lang="ts">
import { computed, onUnmounted, ref, shallowRef, watch } from 'vue'
import { useRoute } from 'vue-router'
import { LoaderCircle, Play, VideoOff } from '@lucide/vue'
import BackBar from '../components/BackBar.vue'
import { mountPlayer } from '../api/player'
import { getVideo } from '../api/youtube'
import { useKeyStore } from '../stores/key'
import { useSearchStore } from '../stores/search'

const route = useRoute()
const keyStore = useKeyStore()
const searchStore = useSearchStore()

const meta = shallowRef<{ title: string; channel: string } | null>(null)
const metaState = shallowRef<'loading' | 'ok' | 'error'>('loading')
const embedState = shallowRef<'idle' | 'loading' | 'ready' | 'error'>('idle')
const embedEl = ref<HTMLElement | null>(null)

let mountToken = 0
let handle: { destroy: () => void } | null = null

function currentId(): string {
  return typeof route.params.id === 'string' ? route.params.id : ''
}

function clearEmbed() {
  handle?.destroy()
  handle = null
  embedEl.value?.replaceChildren()
}

function teardown() {
  mountToken++
  clearEmbed()
  embedState.value = 'idle'
}

async function loadMeta(id: string) {
  const cached = searchStore.results.find((v) => v.id === id)
  if (cached) {
    meta.value = { title: cached.title, channel: cached.channel }
    metaState.value = 'ok'
    return
  }
  meta.value = null
  metaState.value = 'loading'
  if (!keyStore.apiKey) {
    metaState.value = 'error'
    return
  }
  try {
    const details = await getVideo(keyStore.apiKey, id)
    if (currentId() !== id) return
    if (!details) {
      metaState.value = 'error'
      return
    }
    meta.value = { title: details.title, channel: details.channel }
    metaState.value = 'ok'
  } catch {
    if (currentId() === id) metaState.value = 'error'
  }
}

function reset(id: string) {
  teardown()
  meta.value = null
  metaState.value = 'loading'
  void loadMeta(id)
}

watch(
  () => route.params.id,
  (id) => {
    if (typeof id === 'string' && id) reset(id)
  },
  { immediate: true },
)

async function play() {
  const id = currentId()
  const container = embedEl.value
  if (!id || !container) return
  const token = ++mountToken
  embedState.value = 'loading'
  const host = document.createElement('div')
  container.appendChild(host)
  try {
    const mounted = await mountPlayer(host, {
      videoId: id,
      onReady: () => {
        if (token === mountToken) embedState.value = 'ready'
      },
      onError: () => {
        if (token !== mountToken) return
        clearEmbed()
        embedState.value = 'error'
      },
    })
    if (token !== mountToken) {
      mounted.destroy()
      return
    }
    handle = mounted
  } catch {
    if (token === mountToken) {
      host.remove()
      embedState.value = 'error'
    }
  }
}

onUnmounted(teardown)

const showError = computed(
  () => metaState.value === 'error' || embedState.value === 'error',
)
const showSpinner = computed(
  () => metaState.value === 'loading' || embedState.value === 'loading',
)
const showPlay = computed(() => metaState.value === 'ok' && embedState.value === 'idle')
</script>

<template>
  <main class="watch-page">
    <BackBar />
    <div class="watch-content">
      <div class="video-column">
        <div ref="embedEl" class="embed">
          <div v-if="showError" class="embed-block">
            <VideoOff class="embed-block-icon" :size="32" />
            <p class="embed-error-title">Video unavailable.</p>
            <p class="embed-error-hint">Go back and pick another one.</p>
          </div>
          <div v-else-if="showSpinner" class="embed-block">
            <LoaderCircle class="embed-spinner" :size="32" />
          </div>
          <button
            v-else-if="showPlay"
            type="button"
            class="embed-play"
            aria-label="Play video"
            @click="play"
          >
            <Play :size="48" />
          </button>
        </div>
        <div class="meta">
          <template v-if="metaState === 'ok' && meta">
            <h1 class="video-title">{{ meta.title }}</h1>
            <div class="channel-row">
              <span class="avatar" aria-hidden="true" />
              <span class="channel-name">{{ meta.channel }}</span>
            </div>
          </template>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.watch-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.watch-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-8) var(--space-32) var(--space-32);
}

.video-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 960px;
}

.embed {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #000000;
}

.embed-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-8);
  padding: 0 var(--space-16);
  text-align: center;
}

.embed-block-icon {
  color: var(--text-muted);
}

.embed-error-title {
  margin: 0;
  font-size: var(--size-body);
  font-weight: 500;
  color: var(--text);
}

.embed-error-hint {
  margin: 0;
  font-size: var(--size-label);
  color: var(--text-muted);
}

.embed-spinner {
  color: var(--text-muted);
  animation: spin 1s linear infinite;
}

.embed-play {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text);
  cursor: pointer;
}

.embed-play:focus-visible {
  outline: none;
  border-color: var(--focus);
}

.meta {
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
}

.video-title {
  margin: 0;
  font-size: var(--size-title);
  font-weight: 600;
  color: var(--text);
}

.channel-row {
  display: flex;
  align-items: center;
  gap: var(--space-8);
}

.avatar {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  background: var(--fill-1);
  border-radius: 9999px;
}

.channel-name {
  font-size: var(--size-label);
  color: var(--text-muted);
}

.embed :deep(iframe) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .watch-content {
    justify-content: flex-start;
    padding: var(--space-8) var(--space-16) var(--space-16);
  }

  .video-column {
    gap: var(--space-16);
  }

  .video-title {
    font-size: var(--size-title-sm);
  }
}
</style>
