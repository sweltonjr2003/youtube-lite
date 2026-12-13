import { defineStore } from 'pinia'

const STORAGE_KEY = 'yl-theme'

export type Theme = 'dark' | 'light'

function loadTheme(): Theme {
  if (typeof localStorage === 'undefined') return 'dark'
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export const useSettingsStore = defineStore('settings', {
  state: () => ({ theme: loadTheme() }),
  actions: {
    setTheme(theme: Theme) {
      this.theme = theme
      this.applyTheme()
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.setItem(STORAGE_KEY, theme)
        } catch {
          // storage unavailable; theme still applies for this session
        }
      }
    },
    toggleTheme() {
      this.setTheme(this.theme === 'dark' ? 'light' : 'dark')
    },
    applyTheme() {
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.mode = this.theme
      }
    },
  },
})
