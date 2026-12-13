import { describe, expect, it } from 'vitest'
import { formatAge, formatViews } from '../src/utils/format'

describe('formatViews', () => {
  it('returns empty for null', () => {
    expect(formatViews(null)).toBe('')
  })

  it('keeps small numbers as-is', () => {
    expect(formatViews(999)).toBe('999')
  })

  it('formats thousands as K', () => {
    expect(formatViews(48_000)).toBe('48K')
    expect(formatViews(12_000)).toBe('12K')
    expect(formatViews(203_000)).toBe('203K')
  })

  it('formats millions as M with one decimal', () => {
    expect(formatViews(1_250_000)).toBe('1.3M')
    expect(formatViews(2_000_000)).toBe('2M')
  })
})

describe('formatAge', () => {
  it('formats days', () => {
    const fiveDaysAgo = new Date(Date.now() - 5 * 86_400_000).toISOString()
    expect(formatAge(fiveDaysAgo)).toBe('5 days ago')
  })

  it('formats weeks', () => {
    const twoWeeksAgo = new Date(Date.now() - 14 * 86_400_000).toISOString()
    expect(formatAge(twoWeeksAgo)).toBe('2 weeks ago')
  })

  it('formats months', () => {
    const twoMonthsAgo = new Date(Date.now() - 60 * 86_400_000).toISOString()
    expect(formatAge(twoMonthsAgo)).toBe('2 months ago')
  })

  it('returns empty for invalid dates', () => {
    expect(formatAge('not-a-date')).toBe('')
  })
})
