<script setup lang="ts">
import type { Component } from 'vue'

const props = defineProps<{
  icon: Component
  label: string
}>()
</script>

<template>
  <button type="button" class="icon-button" :aria-label="props.label">
    <component :is="props.icon" :size="20" />
  </button>
</template>

<style scoped>
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
}

.icon-button:hover {
  border-color: var(--border);
}

.icon-button:focus-visible {
  outline: none;
  border-color: var(--focus);
}
</style>
