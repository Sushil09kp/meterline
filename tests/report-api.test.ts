import { beforeEach, describe, expect, it, vi } from 'vitest'
import handler from '../api/report'
import share from '../api/share'
import { checkQuota } from '../server/limits'
import { MODELS } from '../shared/models'

vi.mock('../server/limits', () => ({ checkQuota: vi.fn() }))

// A fake database that remembers what was saved.
const saved: { id: string; inputs: string; savings: number }[] = []
let broken = false

vi.mock('../server/db', () => ({
  getSql: () => async (parts: TemplateStringsArray, ...values: unknown[]) => {
    if (broken) throw new Error('database down')
    const text = parts.join('?')

    if (text.includes('INSERT INTO reports')) {
      saved.push({ id: String(values[0]), inputs: String(values[1]), savings: Number(values[2]) })
      return []
    }

    const row = saved.find((item) => item.id === values[0])
    return row ? [{ inputs: JSON.parse(row.inputs) }] : []
  },
}))

const line = {
  currentModelId: MODELS[0].id,
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  taskType: 'chat',
  qualityRequirement: 'good-enough',
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0,
}

const post = (body: unknown) =>
  new Request('http://localhost/api/report', { method: 'POST', body: JSON.stringify(body) })

beforeEach(() => {
  saved.length = 0
  broken = false
  vi.mocked(checkQuota).mockResolvedValue('ok')
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

describe('POST /api/report', () => {
  it('saves a valid report and returns a random id', async () => {
    const response = await handler.fetch(post({ lines: [line] }))
    const body = await response.json()

    expect(response.status).toBe(201)
    expect(body.id).toMatch(/^[A-Za-z0-9_-]{16}$/)
    expect(saved).toHaveLength(1)
  })

  it('works out the savings itself, ignoring any number from the browser', async () => {
    await handler.fetch(post({ lines: [line], monthlySavings: 999999 }))

    expect(saved[0].savings).toBeGreaterThan(0)
    expect(saved[0].savings).not.toBe(999999)
  })

  it('rejects bad input without touching the database', async () => {
    const response = await handler.fetch(post({ lines: [{ ...line, requestsPerMonth: -5 }] }))

    expect(response.status).toBe(400)
    expect(saved).toHaveLength(0)
  })

  it('stops a visitor who is over the daily limit', async () => {
    vi.mocked(checkQuota).mockResolvedValue('visitor-limit')
    const response = await handler.fetch(post({ lines: [line] }))

    expect(response.status).toBe(429)
    expect(saved).toHaveLength(0)
  })

  it('reports a clear error when the database fails', async () => {
    broken = true
    const response = await handler.fetch(post({ lines: [line] }))

    expect(response.status).toBe(500)
  })
})

describe('GET /api/report and the public page', () => {
  async function saveOne() {
    const response = await handler.fetch(post({ lines: [line] }))
    return (await response.json()).id as string
  }

  it('returns a saved report by id', async () => {
    const id = await saveOne()
    const response = await handler.fetch(new Request(`http://localhost/api/report?id=${id}`))
    const body = await response.json()

    expect(response.status).toBe(200)
    expect(body.lines).toHaveLength(1)
  })

  it('says not found for a guessed or unknown id', async () => {
    const guessed = await handler.fetch(new Request('http://localhost/api/report?id=1'))
    const unknown = await handler.fetch(new Request(`http://localhost/api/report?id=${'a'.repeat(16)}`))

    expect(guessed.status).toBe(404)
    expect(unknown.status).toBe(404)
  })

  it('serves a public page with preview tags and no email', async () => {
    const id = await saveOne()
    const response = await share.fetch(new Request(`http://localhost/api/share?id=${id}`, {
      headers: { host: 'meterline.example' },
    }))
    const html = await response.text()

    expect(response.status).toBe(200)
    expect(html).toContain('og:title')
    expect(html).toContain(`https://meterline-eosin.vercel.app/r/${id}`)
    expect(html.toLowerCase()).not.toContain('@')
  })

  it('serves a not-found page that search engines skip', async () => {
    const response = await share.fetch(new Request('http://localhost/api/share?id=nope'))

    expect(response.status).toBe(404)
    expect(await response.text()).toContain('noindex')
  })
})
