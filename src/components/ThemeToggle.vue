<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import IconButton from './IconButton.vue'
import { useSettingsStore } from '../stores/settings'

const settings = useSettingsStore()
</script>

<template>
  <IconButton
    :icon="settings.theme === 'dark' ? Sun : Moon"
    :label="settings.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
    @click="settings.toggleTheme()"
  />
</template>
