import { beforeEach, describe, expect, it, vi } from 'vitest'
import { LIMITS } from '../shared/limits'
import { checkQuota, visitorId } from '../server/limits'

// A fake database: it counts how many times each key was used.
const counts = new Map<string, number>()
let broken = false

vi.mock('../server/db', () => ({
  getSql: () => async (_parts: TemplateStringsArray, ...values: unknown[]) => {
    if (broken) throw new Error('database down')
    const key = String(values[0])
    counts.set(key, (counts.get(key) ?? 0) + 1)
    return [{ count: counts.get(key) }]
  },
}))

function requestFrom(ip: string) {
  return new Request('http://localhost/api/extract', { headers: { 'x-real-ip': ip } })
}

beforeEach(() => {
  counts.clear()
  broken = false
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('visitorId', () => {
  it('hides the IP address but is the same for the same visitor', () => {
    const first = visitorId(requestFrom('203.0.113.5'))

    expect(first).toBe(visitorId(requestFrom('203.0.113.5')))
    expect(first).not.toContain('203')
    expect(first).not.toBe(visitorId(requestFrom('203.0.113.6')))
  })
})

describe('checkQuota', () => {
  it('allows requests up to the visitor limit, then blocks', async () => {
    const results = []
    for (let i = 0; i <= LIMITS.extract.perVisitor; i++) {
      results.push(await checkQuota(requestFrom('1.1.1.1'), 'extract'))
    }

    expect(results.slice(0, -1).every((result) => result === 'ok')).toBe(true)
    expect(results.at(-1)).toBe('visitor-limit')
  })

  it('counts each visitor separately', async () => {
    for (let i = 0; i < LIMITS.extract.perVisitor; i++) {
      await checkQuota(requestFrom('1.1.1.1'), 'extract')
    }

    expect(await checkQuota(requestFrom('2.2.2.2'), 'extract')).toBe('ok')
  })

  it('stops everyone once the site-wide cap is used', async () => {
    counts.set('extract:site', LIMITS.extract.sitewide)

    expect(await checkQuota(requestFrom('3.3.3.3'), 'extract')).toBe('site-limit')
  })

  it('fails closed when the database is down', async () => {
    broken = true

    expect(await checkQuota(requestFrom('4.4.4.4'), 'extract')).toBe('unavailable')
  })
})
