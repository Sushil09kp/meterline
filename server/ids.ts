import { randomBytes } from 'node:crypto'

// 12 random bytes = 96 bits, written in 16 URL-safe characters. Nobody can guess the next one.
export function newReportId(): string {
  return randomBytes(12).toString('base64url')
}

export function isReportId(value: unknown): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{16}$/.test(value)
}
