<script setup lang="ts">
import { computed } from 'vue'
import type { VideoResult } from '../api/youtube'
import { formatAge, formatViews } from '../utils/format'

const props = defineProps<{ video: VideoResult }>()

const meta = computed(() =>
  [props.video.channel, formatViews(props.video.views), formatAge(props.video.publishedAt)]
    .filter(Boolean)
    .join(' · '),
)
</script>

<template>
  <RouterLink class="result-row" :to="{ name: 'watch', params: { id: video.id } }">
    <div class="result-thumb">
      <img v-if="video.thumbnail" :src="video.thumbnail" :alt="video.title" loading="lazy" />
    </div>
    <div class="result-meta">
      <p class="result-title">{{ video.title }}</p>
      <p class="result-sub">{{ meta }}</p>
    </div>
  </RouterLink>
</template>

<style scoped>
.result-row {
  display: flex;
  align-items: center;
  gap: var(--space-16);
  padding: var(--space-12) 0;
  color: inherit;
  text-decoration: none;
}

.result-row:not(:first-child) {
  border-top: 1px solid var(--border);
}

.result-row:hover .result-title {
  text-decoration: underline;
}

.result-thumb {
  flex-shrink: 0;
  width: 240px;
  height: 135px;
  overflow: hidden;
  background: var(--fill-2);
  border-radius: var(--radius-sm);
}

.result-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.result-meta {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.result-title {
  margin: 0;
  font-size: var(--size-body);
  font-weight: 500;
  color: var(--text);
}

.result-sub {
  margin: 0;
  font-size: var(--size-label);
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .result-row {
    gap: var(--space-12);
    padding: 10px 0;
  }

  .result-thumb {
    width: 140px;
    height: 79px;
  }

  .result-meta {
    gap: var(--space-4);
  }

  .result-title {
    font-size: var(--size-label);
  }

  .result-sub {
    font-size: var(--size-small);
  }
}
</style>
