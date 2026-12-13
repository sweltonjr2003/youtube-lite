import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useKeyStore } from '../src/stores/key'

function stubStorage() {
  const mem = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  })
}

function jsonResponse(ok: boolean): Response {
  return { ok, json: async () => ({}) } as Response
}

describe('key store', () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
    stubStorage()
    setActivePinia(createPinia())
  })

  it('starts missing when nothing is stored', () => {
    const s = useKeyStore()
    expect(s.status).toBe('missing')
    expect(s.apiKey).toBe('')
  })

  it('saves a valid key and persists it', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(true))
    vi.stubGlobal('fetch', fetchMock)
    const s = useKeyStore()
    const ok = await s.save('abc123')
    expect(ok).toBe(true)
    expect(s.status).toBe('valid')
    expect(s.apiKey).toBe('abc123')
    expect(localStorage.getItem('yl-key')).toBe('abc123')
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('marks invalid when the API rejects the key', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(false)))
    const s = useKeyStore()
    const ok = await s.save('bad-key')
    expect(ok).toBe(false)
    expect(s.status).toBe('invalid')
    expect(localStorage.getItem('yl-key')).toBeNull()
  })

  it('marks invalid on network error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    const s = useKeyStore()
    const ok = await s.save('any')
    expect(ok).toBe(false)
    expect(s.status).toBe('invalid')
  })

  it('restores a stored key as valid', () => {
    localStorage.setItem('yl-key', 'stored-key')
    setActivePinia(createPinia())
    const s = useKeyStore()
    expect(s.status).toBe('valid')
    expect(s.apiKey).toBe('stored-key')
  })

  it('clears the key', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(true)))
    const s = useKeyStore()
    await s.save('abc')
    s.clear()
    expect(s.status).toBe('missing')
    expect(s.apiKey).toBe('')
    expect(localStorage.getItem('yl-key')).toBeNull()
  })
})
