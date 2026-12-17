import { getSql } from '../server/db.js'
import { isReportId } from '../server/ids.js'
import { renderNotFound, renderSharePage } from '../server/sharePage.js'
import { cleanReportLines } from '../shared/reportInput.js'

function html(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
    },
  })
}

// The public page for one report: /r/<id>. It is plain HTML, so link previews can read it.
export default {
  async fetch(request: Request): Promise<Response> {
    const id = new URL(request.url).searchParams.get('id')
    if (!isReportId(id)) return html(renderNotFound(), 404)

    try {
      const sql = getSql()
      const rows = await sql`SELECT inputs FROM reports WHERE id = ${id}`
      const lines = rows.length > 0 ? cleanReportLines(rows[0].inputs) : null
      if (!lines) return html(renderNotFound(), 404)

      const origin = 'https://meterline-eosin.vercel.app'

      return html(renderSharePage(lines, origin, id))
    } catch (error) {
      console.error('Share page failed:', error instanceof Error ? error.name : 'unknown')
      return new Response('This page could not be loaded. Please try again.', { status: 500 })
    }
  },
}
