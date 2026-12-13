interface YTPlayer {
  destroy(): void
}

type YTPlayerConstructor = new (el: HTMLElement, options: Record<string, unknown>) => YTPlayer

interface YouTubeWindow {
  YT?: { Player: YTPlayerConstructor }
  onYouTubeIframeAPIReady?: () => void
}

let apiPromise: Promise<YTPlayerConstructor> | null = null

function loadApi(): Promise<YTPlayerConstructor> {
  const w = window as unknown as YouTubeWindow
  if (w.YT?.Player) return Promise.resolve(w.YT.Player)
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const previous = w.onYouTubeIframeAPIReady
      w.onYouTubeIframeAPIReady = () => {
        previous?.()
        resolve(w.YT!.Player)
      }
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.onerror = () => {
        apiPromise = null
        reject(new Error('youtube api failed'))
      }
      document.head.appendChild(script)
    })
  }
  return apiPromise
}

export interface MountPlayerOptions {
  videoId: string
  onReady: () => void
  onError: () => void
}

export async function mountPlayer(
  host: HTMLElement,
  options: MountPlayerOptions,
): Promise<{ destroy: () => void }> {
  const Player = await loadApi()
  let destroyed = false
  const player = new Player(host, {
    width: '100%',
    height: '100%',
    videoId: options.videoId,
    playerVars: { rel: 0, modestbranding: 1, playsinline: 1, autoplay: 1 },
    events: {
      onReady: () => {
        if (!destroyed) options.onReady()
      },
      onError: () => {
        if (!destroyed) options.onError()
      },
    },
  })
  return {
    destroy() {
      destroyed = true
      player.destroy()
    },
  }
}
