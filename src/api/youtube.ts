const API_BASE = 'https://www.googleapis.com/youtube/v3'

export interface VideoResult {
  id: string
  title: string
  channel: string
  thumbnail: string
  views: number | null
  duration: string
  publishedAt: string
}

interface SearchResponse {
  items?: Array<{
    id?: { videoId?: string }
    snippet?: {
      title?: string
      channelTitle?: string
      publishedAt?: string
      thumbnails?: { medium?: { url?: string }; default?: { url?: string } }
    }
  }>
}

interface VideosResponse {
  items?: Array<{
    id?: string
    statistics?: { viewCount?: string }
    contentDetails?: { duration?: string }
  }>
}

interface VideoListResponse {
  items?: Array<{
    id?: string
    snippet?: { title?: string; channelTitle?: string }
  }>
}

export interface VideoDetails {
  id: string
  title: string
  channel: string
}

export async function validateKey(key: string): Promise<boolean> {
  try {
    const url = `${API_BASE}/videos?part=id&id=dQw4w9WgXcQ&key=${encodeURIComponent(key)}`
    const res = await fetch(url)
    return res.ok
  } catch {
    return false
  }
}

export async function searchVideos(key: string, query: string): Promise<VideoResult[]> {
  const searchUrl = `${API_BASE}/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(query)}&key=${encodeURIComponent(key)}`
  const res = await fetch(searchUrl)
  if (!res.ok) throw new Error('search failed')
  const data = (await res.json()) as SearchResponse
  const items = (data.items ?? []).filter((i) => i.id?.videoId)

  const details = new Map<string, { views: number | null; duration: string }>()
  const ids = items.map((i) => i.id!.videoId!)
  if (ids.length > 0) {
    try {
      const detUrl = `${API_BASE}/videos?part=statistics,contentDetails&id=${ids.join(',')}&key=${encodeURIComponent(key)}`
      const detRes = await fetch(detUrl)
      if (detRes.ok) {
        const detData = (await detRes.json()) as VideosResponse
        for (const d of detData.items ?? []) {
          if (d.id) {
            details.set(d.id, {
              views: d.statistics?.viewCount != null ? Number(d.statistics.viewCount) : null,
              duration: d.contentDetails?.duration ?? '',
            })
          }
        }
      }
    } catch {
      // details are optional; results still render without views/duration
    }
  }

  return items.map((i) => {
    const detail = details.get(i.id!.videoId!)
    return {
      id: i.id!.videoId!,
      title: i.snippet?.title ?? '',
      channel: i.snippet?.channelTitle ?? '',
      thumbnail: i.snippet?.thumbnails?.medium?.url ?? i.snippet?.thumbnails?.default?.url ?? '',
      views: detail?.views ?? null,
      duration: detail?.duration ?? '',
      publishedAt: i.snippet?.publishedAt ?? '',
    }
  })
}

export async function getVideo(key: string, id: string): Promise<VideoDetails | null> {
  const url = `${API_BASE}/videos?part=snippet&id=${encodeURIComponent(id)}&key=${encodeURIComponent(key)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('video failed')
  const data = (await res.json()) as VideoListResponse
  const item = data.items?.[0]
  if (!item?.id) return null
  return {
    id: item.id,
    title: item.snippet?.title ?? '',
    channel: item.snippet?.channelTitle ?? '',
  }
}
