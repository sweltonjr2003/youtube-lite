<script setup lang="ts">
import Wordmark from './Wordmark.vue'
import SearchField from './SearchField.vue'
import ThemeToggle from './ThemeToggle.vue'

const model = defineModel<string>({ default: '' })
const props = defineProps<{ autofocus?: boolean }>()
const emit = defineEmits<{ submit: [] }>()
</script>

<template>
  <div class="top-bar">
    <div class="bar-row">
      <Wordmark class="bar-brand" />
      <div class="bar-field">
        <SearchField
          v-model="model"
          variant="compact"
          :autofocus="props.autofocus"
          @submit="emit('submit')"
        />
      </div>
      <div class="bar-slot">
        <ThemeToggle />
      </div>
    </div>
    <div class="bar-line" />
  </div>
</template>

<style scoped>
.top-bar {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.bar-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-24);
  padding: var(--space-16) var(--space-32);
}

.bar-brand {
  order: 1;
}

.bar-field {
  order: 2;
  flex: 1;
  min-width: 0;
}

.bar-slot {
  order: 3;
  display: flex;
  justify-content: center;
  width: 90px;
}

.bar-line {
  height: 1px;
  background: var(--border);
}

@media (max-width: 768px) {
  .bar-row {
    gap: 0;
    padding: var(--space-16) var(--space-16) 0;
  }

  .bar-slot {
    order: 2;
    width: auto;
    margin-left: auto;
  }

  .bar-field {
    order: 3;
    flex-basis: 100%;
    padding: var(--space-12) 0;
  }
}
</style>
