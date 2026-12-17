import { getSql } from '../server/db.js'
import { isReportId, newReportId } from '../server/ids.js'
import { checkQuota } from '../server/limits.js'
import { quotaMessage } from '../shared/limits.js'
import { cleanReportLines } from '../shared/reportInput.js'
import { summarize } from '../shared/summary.js'

function reply(body: unknown, status = 200) {
  return Response.json(body, { status })
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === 'GET') return getReport(request)
    if (request.method === 'POST') return saveReport(request)

    return reply({ ok: false, message: 'Method not allowed.' }, 405)
  },
}

async function saveReport(request: Request): Promise<Response> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return reply({ ok: false, message: 'That request could not be read.' }, 400)
  }

  const lines = cleanReportLines(
    typeof body === 'object' && body !== null ? (body as { lines?: unknown }).lines : undefined,
  )
  if (!lines) {
    return reply({ ok: false, message: 'Those workload details could not be saved.' }, 400)
  }

  const quota = await checkQuota(request, 'report')
  if (quota !== 'ok') {
    return reply({ ok: false, message: quotaMessage(quota) }, quota === 'unavailable' ? 503 : 429)
  }

  // The savings are worked out here from the inputs. We never trust a number from the browser.
  const { monthlySavings } = summarize(lines)
  const id = newReportId()

  try {
    const sql = getSql()
    await sql`
      INSERT INTO reports (id, inputs, monthly_savings)
      VALUES (${id}, ${JSON.stringify(lines)}::jsonb, ${monthlySavings})`
  } catch (error) {
    console.error('Saving report failed:', error instanceof Error ? error.name : 'unknown')
    return reply({ ok: false, message: 'The report could not be saved. Please try again.' }, 500)
  }

  return reply({ ok: true, id }, 201)
}

async function getReport(request: Request): Promise<Response> {
  const id = new URL(request.url).searchParams.get('id')
  if (!isReportId(id)) return reply({ ok: false, message: 'Report not found.' }, 404)

  try {
    const sql = getSql()
    const rows = await sql`SELECT inputs FROM reports WHERE id = ${id}`
    if (rows.length === 0) return reply({ ok: false, message: 'Report not found.' }, 404)

    // Stored lines are checked again, in case the table was ever edited by hand.
    const lines = cleanReportLines(rows[0].inputs)
    if (!lines) return reply({ ok: false, message: 'Report not found.' }, 404)

    return reply({ ok: true, id, lines })
  } catch (error) {
    console.error('Reading report failed:', error instanceof Error ? error.name : 'unknown')
    return reply({ ok: false, message: 'The report could not be loaded.' }, 500)
  }
}
