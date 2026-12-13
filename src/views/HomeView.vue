<script setup lang="ts">
import { shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import { Key as KeyIcon } from '@lucide/vue'
import Wordmark from '../components/Wordmark.vue'
import IconButton from '../components/IconButton.vue'
import ThemeToggle from '../components/ThemeToggle.vue'
import SearchField from '../components/SearchField.vue'
import { useKeyStore } from '../stores/key'

const router = useRouter()
const keyStore = useKeyStore()
const query = shallowRef('')

function goSetup() {
  router.push({ name: 'setup' })
}

function onSearch() {
  router.push({ name: 'search', query: { q: query.value } })
}
</script>

<template>
  <div class="home">
    <header class="home-header">
      <Wordmark />
      <div class="home-header-spacer" />
      <IconButton :icon="KeyIcon" label="API key setup" @click="goSetup" />
      <ThemeToggle />
    </header>
    <main class="home-hero">
      <div class="home-hero-column">
        <SearchField v-model="query" autofocus @submit="onSearch" />
        <p v-if="keyStore.status === 'missing'" class="home-setup-hint">
          Search needs an API key.
          <RouterLink class="home-setup-link" to="/setup">Set up</RouterLink>
        </p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.home-header {
  display: flex;
  align-items: center;
  gap: var(--space-16);
  padding: var(--space-32) var(--space-32) 0;
}

.home-header-spacer {
  flex: 1;
  height: 20px;
}

.home-hero {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: var(--space-32);
}

.home-hero-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-24);
}

.home-setup-hint {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  margin: 0;
  font-size: var(--size-label);
  color: var(--text-muted);
}

.home-setup-link {
  color: var(--primary);
  font-weight: 500;
  text-decoration: none;
}

.home-setup-link:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .home-header {
    padding: 20px 20px 0;
  }

  .home-hero {
    padding: var(--space-16);
  }

  .home-hero-column {
    gap: 20px;
    width: 100%;
  }
}
</style>
