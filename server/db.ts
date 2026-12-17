import { neon } from '@neondatabase/serverless'

// The connection string is a secret. It exists only in the server's environment.
export function getSql() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is not set')
  return neon(url)
}
