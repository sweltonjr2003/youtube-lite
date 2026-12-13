<script setup lang="ts">
import { ExternalLink } from '@lucide/vue'

interface StepLink {
  label: string
  href: string
}

defineProps<{
  number: number
  title: string
  hint: string
  link?: StepLink
}>()
</script>

<template>
  <li class="step">
    <span class="step-number">{{ number }}</span>
    <div class="step-text">
      <p class="step-title">{{ title }}</p>
      <p class="step-hint">{{ hint }}</p>
      <a v-if="link" class="step-link" :href="link.href" target="_blank" rel="noopener noreferrer">
        <ExternalLink :size="14" />
        {{ link.label }}
      </a>
    </div>
  </li>
</template>

<style scoped>
.step {
  display: flex;
  gap: var(--space-16);
}

.step-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  background: var(--fill-2);
  border-radius: var(--radius-full);
  font-size: var(--size-small);
  font-weight: 600;
  color: var(--text);
}

.step-text {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.step-title {
  margin: 0;
  font-size: var(--size-body);
  font-weight: 500;
  color: var(--text);
}

.step-hint {
  margin: 0;
  font-size: var(--size-label);
  color: var(--text-muted);
}

.step-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  padding-top: var(--space-4);
  font-size: var(--size-label);
  font-weight: 500;
  color: var(--primary);
  text-decoration: none;
}

.step-link:hover {
  text-decoration: underline;
}
</style>
