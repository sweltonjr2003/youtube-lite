export function formatViews(views: number | null): string {
  if (views == null) return ''
  if (views >= 1_000_000) {
    return `${Number((views / 1_000_000).toFixed(1))}M`
  }
  if (views >= 1000) {
    return `${Math.round(views / 1000)}K`
  }
  return String(views)
}

const relativeTime = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

export function formatAge(publishedAt: string): string {
  const then = new Date(publishedAt).getTime()
  if (Number.isNaN(then)) return ''
  const days = (Date.now() - then) / 86_400_000
  if (days >= 365) return relativeTime.format(-Math.round(days / 365), 'year')
  if (days >= 30) return relativeTime.format(-Math.round(days / 30), 'month')
  if (days >= 7) return relativeTime.format(-Math.round(days / 7), 'week')
  return relativeTime.format(-Math.max(0, Math.round(days)), 'day')
}
