<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import { CircleAlert, CircleCheck, Key as KeyIcon } from '@lucide/vue'
import { useKeyStore } from '../stores/key'

const router = useRouter()
const keyStore = useKeyStore()
const draft = shallowRef(keyStore.apiKey)
const error = shallowRef(false)
const saved = shallowRef(false)

const hasText = computed(() => draft.value.trim() !== '')

function onInput() {
  error.value = false
  saved.value = false
}

async function onSave() {
  if (!hasText.value || keyStore.validating) return
  error.value = false
  saved.value = false
  const ok = await keyStore.save(draft.value.trim())
  if (ok) {
    saved.value = true
  } else {
    error.value = true
  }
}

function goSearch() {
  router.push({ name: 'search' })
}
</script>

<template>
  <div class="key-form">
    <template v-if="!saved">
      <label class="key-label" for="api-key">API key</label>
      <div class="key-field" :class="{ 'is-error': error }">
        <KeyIcon class="key-field-icon" :class="{ 'is-filled': hasText }" :size="18" />
        <input
          id="api-key"
          v-model="draft"
          class="key-input"
          type="text"
          placeholder="Paste your API key"
          autocomplete="off"
          spellcheck="false"
          @input="onInput"
          @keydown.enter="onSave"
        />
      </div>
      <p v-if="error" class="key-error">
        <CircleAlert :size="14" />
        That key was rejected. Check it and try again.
      </p>
      <button type="button" class="key-save" :disabled="!hasText" @click="onSave">
        Save
      </button>
    </template>
    <div v-else class="key-success">
      <div class="key-success-row">
        <CircleCheck class="key-success-icon" :size="24" />
        <div class="key-success-text">
          <p class="key-success-title">Key saved.</p>
          <p class="key-success-hint">You can search now.</p>
        </div>
      </div>
      <button type="button" class="key-search" @click="goSearch">Search</button>
    </div>
  </div>
</template>

<style scoped>
.key-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-12);
}

.key-label {
  font-size: var(--size-body);
  font-weight: 500;
  color: var(--text);
}

.key-field {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px var(--space-16);
  background: var(--fill-1);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.key-field:focus-within {
  border-color: var(--focus);
}

.key-field.is-error {
  border-color: var(--danger);
}

.key-field-icon {
  flex-shrink: 0;
  color: var(--text-placeholder);
}

.key-field-icon.is-filled {
  color: var(--text-muted);
}

.key-input {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--text);
  font-family: var(--font-family);
  font-size: var(--size-body);
  caret-color: var(--focus);
}

.key-input::placeholder {
  color: var(--text-placeholder);
}

.key-error {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0;
  font-size: var(--size-label);
  color: var(--danger);
}

.key-save,
.key-search {
  align-self: flex-start;
  padding: 10px 20px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--primary);
  color: var(--on-dark);
  font-family: var(--font-family);
  font-size: var(--size-body);
  font-weight: 500;
  cursor: pointer;
}

.key-save:hover:not(:disabled),
.key-search:hover {
  background: var(--primary-hover);
}

.key-save:active:not(:disabled),
.key-search:active {
  background: var(--primary-pressed);
}

.key-save:focus-visible,
.key-search:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.key-save:disabled {
  background: var(--fill-2);
  color: var(--text-disabled);
  cursor: not-allowed;
}

.key-success {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.key-success-row {
  display: flex;
  align-items: center;
  gap: var(--space-12);
}

.key-success-icon {
  flex-shrink: 0;
  color: var(--success);
}

.key-success-text {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.key-success-title {
  margin: 0;
  font-size: var(--size-body);
  font-weight: 500;
  color: var(--text);
}

.key-success-hint {
  margin: 0;
  font-size: var(--size-label);
  color: var(--text-muted);
}
</style>
