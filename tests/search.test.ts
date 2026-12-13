import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useSearchStore } from '../src/stores/search'
import { useKeyStore } from '../src/stores/key'

function stubStorage() {
  const mem = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  })
}

function jsonResponse(body: unknown): Response {
  return { ok: true, json: async () => body } as Response
}

const searchBody = {
  items: [
    {
      id: { videoId: 'v1' },
      snippet: {
        title: 'First video',
        channelTitle: 'Some channel',
        publishedAt: '2026-01-01T00:00:00Z',
        thumbnails: { medium: { url: 'https://img.example/1.jpg' } },
      },
    },
    { id: { playlistId: 'p1' }, snippet: {} },
  ],
}

const videosBody = {
  items: [
    {
      id: 'v1',
      statistics: { viewCount: '1234' },
      contentDetails: { duration: 'PT5M30S' },
    },
  ],
}

describe('search store', () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
    stubStorage()
    setActivePinia(createPinia())
  })

  it('does nothing without a key', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const s = useSearchStore()
    await s.search('cats')
    expect(fetchMock).not.toHaveBeenCalled()
    expect(s.results).toEqual([])
    expect(s.loading).toBe(false)
    expect(s.error).toBeNull()
  })

  it('does nothing for a blank query', async () => {
    useKeyStore().apiKey = 'k'
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const s = useSearchStore()
    await s.search('   ')
    expect(fetchMock).not.toHaveBeenCalled()
    expect(s.loading).toBe(false)
  })

  it('searches and merges video details', async () => {
    useKeyStore().apiKey = 'k'
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse(searchBody))
      .mockResolvedValueOnce(jsonResponse(videosBody))
    vi.stubGlobal('fetch', fetchMock)
    const s = useSearchStore()
    await s.search('deep work')
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(s.loading).toBe(false)
    expect(s.error).toBeNull()
    expect(s.results).toHaveLength(1)
    expect(s.results[0]).toMatchObject({
      id: 'v1',
      title: 'First video',
      channel: 'Some channel',
      thumbnail: 'https://img.example/1.jpg',
      views: 1234,
      duration: 'PT5M30S',
      publishedAt: '2026-01-01T00:00:00Z',
    })
  })

  it('keeps results usable when the details request fails', async () => {
    useKeyStore().apiKey = 'k'
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse(searchBody))
      .mockResolvedValueOnce({ ok: false, json: async () => ({}) } as Response)
    vi.stubGlobal('fetch', fetchMock)
    const s = useSearchStore()
    await s.search('deep work')
    expect(s.error).toBeNull()
    expect(s.results).toHaveLength(1)
    expect(s.results[0].views).toBeNull()
    expect(s.results[0].duration).toBe('')
  })

  it('sets an error when the search request fails', async () => {
    useKeyStore().apiKey = 'k'
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) } as Response),
    )
    const s = useSearchStore()
    await s.search('anything')
    expect(s.error).toBe('search-failed')
    expect(s.results).toEqual([])
    expect(s.loading).toBe(false)
  })
})
