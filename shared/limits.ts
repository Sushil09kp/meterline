export const LIMITS = {
  extract: { perVisitor: 8, sitewide: 80 },
  report: { perVisitor: 20, sitewide: 1000 },
  lead: { perVisitor: 5, sitewide: 200 },
} as const

export type Scope = keyof typeof LIMITS
export type QuotaResult = 'ok' | 'visitor-limit' | 'site-limit' | 'unavailable'

export function quotaMessage(result: Exclude<QuotaResult, 'ok'>): string {
  switch (result) {
    case 'visitor-limit':
      return 'You have reached today\'s limit. Please use the form, or try again tomorrow.'
    case 'site-limit':
      return 'Meterline has reached its free daily limit. Please use the form, or try again tomorrow.'
    case 'unavailable':
      return 'This feature is paused for a moment. Please use the form.'
  }
}
