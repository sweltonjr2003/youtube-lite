import { defineStore } from 'pinia'
import { searchVideos, type VideoResult } from '../api/youtube'
import { useKeyStore } from './key'

export const useSearchStore = defineStore('search', {
  state: () => ({
    query: '',
    results: [] as VideoResult[],
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async search(query: string) {
      const keyStore = useKeyStore()
      this.query = query
      this.results = []
      this.error = null
      if (!query.trim() || !keyStore.apiKey) {
        this.loading = false
        return
      }
      this.loading = true
      try {
        this.results = await searchVideos(keyStore.apiKey, query)
      } catch {
        this.error = 'search-failed'
      } finally {
        this.loading = false
      }
    },
  },
})
