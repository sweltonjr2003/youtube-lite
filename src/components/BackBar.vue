<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowLeft } from '@lucide/vue'
import ThemeToggle from './ThemeToggle.vue'

const props = withDefaults(defineProps<{ label?: string }>(), { label: 'Back' })
const router = useRouter()

function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push({ name: 'home' })
  }
}
</script>

<template>
  <div class="back-bar">
    <button type="button" class="back-button" @click="goBack">
      <ArrowLeft :size="20" />
      <span>{{ props.label }}</span>
    </button>
    <div class="back-bar-spacer" />
    <ThemeToggle />
  </div>
</template>

<style scoped>
.back-bar {
  display: flex;
  align-items: center;
  gap: var(--space-16);
  padding: var(--space-16) var(--space-32);
}

.back-bar-spacer {
  flex: 1;
  height: 20px;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: var(--space-8);
  padding: var(--space-8) 10px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text);
  font-family: var(--font-family);
  font-size: var(--size-label);
  cursor: pointer;
}

.back-button:hover {
  border-color: var(--border);
}

.back-button:focus-visible {
  outline: none;
  border-color: var(--focus);
}

@media (max-width: 768px) {
  .back-bar {
    padding: var(--space-16) var(--space-16) var(--space-8);
  }
}
</style>
