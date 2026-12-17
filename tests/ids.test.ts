import { describe, expect, it } from 'vitest'
import { isReportId, newReportId } from '../server/ids'

describe('report ids', () => {
  it('are 16 URL-safe characters', () => {
    expect(newReportId()).toMatch(/^[A-Za-z0-9_-]{16}$/)
  })

  it('do not repeat', () => {
    const ids = new Set(Array.from({ length: 2000 }, newReportId))

    expect(ids.size).toBe(2000)
  })

  it('are recognised, and guesses like 1, 2, 3 are not', () => {
    expect(isReportId(newReportId())).toBe(true)
    expect(isReportId('1')).toBe(false)
    expect(isReportId("x'; DROP TABLE reports;--")).toBe(false)
    expect(isReportId(null)).toBe(false)
  })
})
