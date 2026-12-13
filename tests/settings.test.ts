import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useSettingsStore } from '../src/stores/settings'

function stubStorage() {
  const mem = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  })
}

describe('settings store', () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
    stubStorage()
    vi.stubGlobal('document', { documentElement: { dataset: {} as Record<string, string> } })
    setActivePinia(createPinia())
  })

  it('defaults to dark', () => {
    const s = useSettingsStore()
    expect(s.theme).toBe('dark')
  })

  it('toggles to light and persists', () => {
    const s = useSettingsStore()
    s.toggleTheme()
    expect(s.theme).toBe('light')
    expect(localStorage.getItem('yl-theme')).toBe('light')
  })

  it('applies the theme to the document mode', () => {
    const s = useSettingsStore()
    s.toggleTheme()
    expect(document.documentElement.dataset.mode).toBe('light')
  })

  it('restores a persisted theme on load', () => {
    localStorage.setItem('yl-theme', 'light')
    setActivePinia(createPinia())
    const s = useSettingsStore()
    expect(s.theme).toBe('light')
  })
})
