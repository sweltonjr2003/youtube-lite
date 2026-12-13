import { defineStore } from 'pinia'
import { validateKey } from '../api/youtube'

const STORAGE_KEY = 'yl-key'

export type KeyStatus = 'missing' | 'valid' | 'invalid'

function loadKey(): string {
  if (typeof localStorage === 'undefined') return ''
  try {
    return localStorage.getItem(STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

export const useKeyStore = defineStore('key', {
  state: () => {
    const apiKey = loadKey()
    return {
      apiKey,
      status: (apiKey ? 'valid' : 'missing') as KeyStatus,
      validating: false,
    }
  },
  actions: {
    async save(key: string): Promise<boolean> {
      this.validating = true
      try {
        const ok = await validateKey(key)
        if (ok) {
          this.apiKey = key
          this.status = 'valid'
          if (typeof localStorage !== 'undefined') {
            try {
              localStorage.setItem(STORAGE_KEY, key)
            } catch {
              // keep in memory for this session
            }
          }
          return true
        }
        this.status = 'invalid'
        return false
      } finally {
        this.validating = false
      }
    },
    clear() {
      this.apiKey = ''
      this.status = 'missing'
      if (typeof localStorage !== 'undefined') {
        try {
          localStorage.removeItem(STORAGE_KEY)
        } catch {
          // ignore
        }
      }
    },
  },
})
