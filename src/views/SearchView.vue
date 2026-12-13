<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CircleAlert, Search as SearchIcon } from '@lucide/vue'
import SearchTopBar from '../components/SearchTopBar.vue'
import ResultRow from '../components/ResultRow.vue'
import { useKeyStore } from '../stores/key'
import { useSearchStore } from '../stores/search'

const route = useRoute()
const router = useRouter()
const keyStore = useKeyStore()
const searchStore = useSearchStore()

const initialQuery = typeof route.query.q === 'string' ? route.query.q : ''
const draft = shallowRef(initialQuery)
const autofocus = initialQuery === ''

watch(
  () => route.query.q,
  (q) => {
    const query = typeof q === 'string' ? q : ''
    draft.value = query
    void searchStore.search(query)
  },
  { immediate: true },
)

function onSubmit() {
  const q = draft.value.trim()
  const current = typeof route.query.q === 'string' ? route.query.q : ''
  if (q === current) {
    void searchStore.search(q)
  } else {
    router.replace({ name: 'search', query: q ? { q } : {} })
  }
}

const showBanner = computed(() => keyStore.status === 'missing')
const hasKey = computed(() => keyStore.status !== 'missing')
const showError = computed(() => searchStore.error != null && !searchStore.loading)
const showPrompt = computed(
  () => hasKey.value && route.query.q == null && !searchStore.loading && !searchStore.error,
)
const showNoResults = computed(
  () =>
    hasKey.value &&
    route.query.q != null &&
    !searchStore.loading &&
    !searchStore.error &&
    searchStore.results.length === 0,
)
const showSkeleton = computed(() => searchStore.loading)
const showResults = computed(() => !searchStore.loading && searchStore.results.length > 0)
</script>

<template>
  <div class="search-page">
    <SearchTopBar v-model="draft" :autofocus="autofocus" @submit="onSubmit" />

    <template v-if="showBanner">
      <div class="key-banner">
        <CircleAlert class="key-banner-icon" :size="16" />
        <span>Search needs an API key.</span>
        <RouterLink class="key-banner-link" to="/setup">Set up</RouterLink>
      </div>
      <div class="bar-line" />
    </template>

    <div class="search-body">
      <div v-if="showSkeleton" class="search-list">
        <div v-for="n in 4" :key="n" class="skeleton-row">
          <div class="skeleton-thumb" />
          <div class="skeleton-meta">
            <div class="skeleton-title" />
            <div class="skeleton-sub" />
          </div>
        </div>
      </div>

      <div v-else-if="showError" class="search-empty">
        <CircleAlert class="search-empty-icon search-empty-icon--danger" :size="24" />
        <p class="search-empty-text search-empty-text--danger">
          Something went wrong. Try again.
        </p>
      </div>

      <div v-else-if="showPrompt" class="search-empty">
        <SearchIcon class="search-empty-icon" :size="24" />
        <p class="search-empty-text">Type to search.</p>
      </div>

      <div v-else-if="showNoResults" class="search-empty">
        <SearchIcon class="search-empty-icon" :size="24" />
        <p class="search-empty-text">No videos found.</p>
      </div>

      <div v-else-if="showResults" class="search-list">
        <ResultRow v-for="video in searchStore.results" :key="video.id" :video="video" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.key-banner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: var(--space-12) var(--space-32);
  background: var(--fill-1);
  font-size: var(--size-label);
  color: var(--text-muted);
}

.key-banner-icon {
  flex-shrink: 0;
  color: var(--text-muted);
}

.key-banner-link {
  color: var(--primary);
  font-weight: 500;
  text-decoration: none;
}

.key-banner-link:hover {
  text-decoration: underline;
}

.bar-line {
  height: 1px;
  background: var(--border);
}

.search-body {
  display: flex;
  flex: 1;
  flex-direction: column;
}

.search-empty {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-12);
}

.search-empty-icon {
  color: var(--text-placeholder);
}

.search-empty-text {
  margin: 0;
  font-size: var(--size-body);
  color: var(--text-muted);
}

.search-empty-icon--danger {
  color: var(--danger);
}

.search-empty-text--danger {
  color: var(--danger);
}

.search-list {
  display: flex;
  flex-direction: column;
  padding: var(--space-16) var(--space-32);
}

.skeleton-row {
  display: flex;
  align-items: center;
  gap: var(--space-16);
  padding: var(--space-12) 0;
}

.skeleton-row:not(:first-child) {
  border-top: 1px solid var(--border);
}

.skeleton-thumb {
  flex-shrink: 0;
  width: 240px;
  height: 135px;
  background: var(--fill-2);
  border-radius: var(--radius-sm);
}

.skeleton-meta {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 10px;
  padding: var(--space-8) 0;
}

.skeleton-title {
  width: 100%;
  height: 14px;
  background: var(--fill-2);
  border-radius: var(--radius-sm);
}

.skeleton-sub {
  width: 360px;
  max-width: 100%;
  height: 12px;
  background: var(--fill-2);
  border-radius: var(--radius-sm);
}

@media (max-width: 768px) {
  .key-banner {
    padding: var(--space-12) var(--space-16);
  }

  .search-list {
    padding: var(--space-8) var(--space-16);
  }

  .skeleton-row {
    gap: var(--space-12);
    padding: 10px 0;
  }

  .skeleton-thumb {
    width: 140px;
    height: 79px;
  }

  .skeleton-meta {
    gap: var(--space-8);
    padding: 6px 0;
  }

  .skeleton-sub {
    width: 120px;
  }
}
</style>
