<script setup lang="ts">
import { Search, X } from '@lucide/vue'

const props = withDefaults(
  defineProps<{
    placeholder?: string
    autofocus?: boolean
    disabled?: boolean
    variant?: 'large' | 'compact'
  }>(),
  {
    placeholder: 'Search videos…',
    autofocus: false,
    disabled: false,
    variant: 'large',
  },
)

const model = defineModel<string>({ default: '' })
const emit = defineEmits<{ submit: [] }>()

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    emit('submit')
  }
}

function clear() {
  model.value = ''
}
</script>

<template>
  <div
    class="search-field"
    :class="[`search-field--${props.variant}`, { 'is-disabled': props.disabled }]"
  >
    <Search class="search-icon" :size="props.variant === 'large' ? 20 : 18" />
    <input
      v-model="model"
      class="search-input"
      type="text"
      :placeholder="props.placeholder"
      :autofocus="props.autofocus"
      :disabled="props.disabled"
      @keydown="onKeydown"
    />
    <button
      v-if="model !== '' && !props.disabled"
      type="button"
      class="search-clear"
      aria-label="Clear search"
      @click="clear"
    >
      <X :size="props.variant === 'large' ? 18 : 16" />
    </button>
  </div>
</template>

<style scoped>
.search-field {
  display: flex;
  align-items: center;
  gap: var(--space-12);
  padding: var(--space-16) 20px;
  background: var(--fill-1);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.search-field--large {
  width: 640px;
  max-width: 100%;
}

.search-field--compact {
  gap: 10px;
  padding: 10px var(--space-16);
  border-radius: var(--radius-full);
}

.search-field:hover:not(.is-disabled) {
  border-color: var(--focus);
}

.search-field:focus-within {
  border-color: var(--focus);
}

.search-field.is-disabled {
  background: var(--fill-2);
}

.search-icon {
  flex-shrink: 0;
  color: var(--text-placeholder);
}

.search-input {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text);
  font-family: var(--font-family);
  font-size: var(--size-title-sm);
  caret-color: var(--focus);
}

.search-field--compact .search-input {
  font-size: var(--size-body);
}

.search-input::placeholder {
  color: var(--text-placeholder);
}

.search-field.is-disabled .search-input {
  color: var(--text-disabled);
  cursor: not-allowed;
}

.search-field.is-disabled .search-input::placeholder {
  color: var(--text-disabled);
}

.search-clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
}

.search-clear:hover {
  color: var(--text);
}
</style>
