import { buildRequest, checkInput, parseReply } from '../shared/llm.js'
import { quotaMessage } from '../shared/limits.js'
import { checkQuota } from '../server/limits.js'

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'
const TIMEOUT_MS = 10_000

function reply(body: unknown, status = 200) {
  return Response.json(body, { status })
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== 'POST') {
      return reply({ ok: false, message: 'Method not allowed.' }, 405)
    }

    // The key lives only in the server's environment, never in the browser.
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      return reply({ ok: false, message: 'AI input is off right now. Please use the form.' }, 503)
    }

    let text: unknown
    try {
      const body: unknown = await request.json()
      text = typeof body === 'object' && body !== null ? (body as { text?: unknown }).text : undefined
    } catch {
      return reply({ ok: false, message: 'That request could not be read.' }, 400)
    }

    const problem = checkInput(text)
    if (problem) return reply({ ok: false, message: problem }, 400)

    // Cheap checks come first. This one costs a database call, so it comes last.
    const quota = await checkQuota(request, 'extract')
    if (quota !== 'ok') {
      const status = quota === 'unavailable' ? 503 : 429
      return reply({ ok: false, message: quotaMessage(quota) }, status)
    }

    try {
      const upstream = await fetch(GROQ_URL, {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(buildRequest(text as string)),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })

      if (!upstream.ok) {
        console.error('AI provider returned status', upstream.status)
        return reply({ ok: false, message: 'The AI service is busy. Please use the form.' }, 502)
      }

      const parsed = parseReply(await upstream.json())
      if (!parsed) {
        return reply({ ok: false, message: 'The AI answer could not be used. Please use the form.' }, 502)
      }

      return reply({ ok: true, workloads: parsed.workloads })
    } catch (error) {
      console.error('AI request failed:', error instanceof Error ? error.name : 'unknown error')
      return reply({ ok: false, message: 'The AI service did not respond. Please use the form.' }, 502)
    }
  },
}
