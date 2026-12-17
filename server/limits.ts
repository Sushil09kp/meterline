import { createHash } from 'node:crypto'
import { LIMITS, type QuotaResult, type Scope } from '../shared/limits.js'
import { getSql } from './db.js'

// We never store an IP address. We store a short one-way hash of it.
export function visitorId(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  const ip = request.headers.get('x-real-ip') ?? forwarded ?? 'unknown'
  const salt = process.env.RATE_LIMIT_SALT ?? ''

  return createHash('sha256').update(`${salt}${ip}`).digest('hex').slice(0, 16)
}

// Adds one to today's counter and says whether it is still under the limit.
// It is a single SQL statement, so two requests at once cannot skip the count.
async function takeSlot(key: string, max: number): Promise<boolean> {
  const sql = getSql()
  const rows = await sql`
    INSERT INTO usage (day, key, count)
    VALUES ((now() AT TIME ZONE 'UTC')::date, ${key}, 1)
    ON CONFLICT (day, key) DO UPDATE SET count = usage.count + 1
    RETURNING count`

  return Number(rows[0].count) <= max
}

export async function checkQuota(request: Request, scope: Scope): Promise<QuotaResult> {
  const { perVisitor, sitewide } = LIMITS[scope]

  try {
    // The visitor is checked first, so one person cannot use up the whole site's quota.
    if (!(await takeSlot(`${scope}:visitor:${visitorId(request)}`, perVisitor))) {
      return 'visitor-limit'
    }
    if (!(await takeSlot(`${scope}:site`, sitewide))) return 'site-limit'
    return 'ok'
  } catch (error) {
    // If we cannot count, we say no. A broken counter must never mean free spending.
    console.error('Quota check failed:', error instanceof Error ? error.name : 'unknown')
    return 'unavailable'
  }
}
