import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import handler from '../api/extract'

const SECRET = 'test-secret-key'

function post(body: unknown) {
  return new Request('http://localhost/api/extract', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

function aiAnswer(content: string, status = 200) {
  return new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status })
}

beforeEach(() => {
  vi.stubEnv('GROQ_API_KEY', SECRET)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('POST /api/extract', () => {
  it('only accepts POST', async () => {
    const response = await handler.fetch(new Request('http://localhost/api/extract'))

    expect(response.status).toBe(405)
  })

  it('says AI is off when no key is set, so the form can take over', async () => {
    vi.stubEnv('GROQ_API_KEY', '')
    const response = await handler.fetch(post({ text: 'a chatbot' }))

    expect(response.status).toBe(503)
  })

  it('rejects an empty description without calling the AI', async () => {
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)

    const response = await handler.fetch(post({ text: '' }))

    expect(response.status).toBe(400)
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('returns workloads and never exposes the key', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => aiAnswer('{"workloads":[{"inputTokens":300}]}')))

    const response = await handler.fetch(post({ text: 'a support bot' }))
    const raw = await response.text()

    expect(response.status).toBe(200)
    expect(JSON.parse(raw)).toMatchObject({ ok: true })
    expect(raw).not.toContain(SECRET)
  })

  it('falls back with a clear message when the AI service fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => aiAnswer('', 500)))

    const response = await handler.fetch(post({ text: 'a support bot' }))
    const body = await response.json()

    expect(response.status).toBe(502)
    expect(body.message).toContain('use the form')
  })

  it('falls back when the AI times out or the network breaks', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('network down') }))

    const response = await handler.fetch(post({ text: 'a support bot' }))

    expect(response.status).toBe(502)
  })

  it('falls back when the AI answer is not usable', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => aiAnswer('I cannot help with that')))

    const response = await handler.fetch(post({ text: 'a support bot' }))

    expect(response.status).toBe(502)
  })
})
