import { afterEach, describe, expect, it, vi } from 'vitest'
import { getVideo } from '../src/api/youtube'

const fetchMock = vi.fn()

afterEach(() => {
  vi.unstubAllGlobals()
})

function stubFetch(body: unknown, ok = true) {
  fetchMock.mockResolvedValue({ ok, json: () => Promise.resolve(body) })
  vi.stubGlobal('fetch', fetchMock)
}

describe('getVideo', () => {
  it('returns title and channel for a valid video', async () => {
    stubFetch({
      items: [{ id: 'abc123', snippet: { title: 'A title', channelTitle: 'A channel' } }],
    })
    const video = await getVideo('key', 'abc123')
    expect(video).toEqual({ id: 'abc123', title: 'A title', channel: 'A channel' })
    expect(fetchMock.mock.calls[0][0]).toContain('part=snippet')
    expect(fetchMock.mock.calls[0][0]).toContain('id=abc123')
  })

  it('returns null when the video does not exist', async () => {
    stubFetch({ items: [] })
    await expect(getVideo('key', 'missing')).resolves.toBeNull()
  })

  it('throws when the response is not ok', async () => {
    stubFetch({}, false)
    await expect(getVideo('bad-key', 'abc123')).rejects.toThrow('video failed')
  })
})
