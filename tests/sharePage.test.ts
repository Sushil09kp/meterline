import { describe, expect, it } from 'vitest'
import { escapeHtml, renderSharePage } from '../server/sharePage'
import type { SavedLine } from '../shared/summary'

const line: SavedLine = {
  currentModelId: 'claude-fable-5-2',
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  taskType: 'chat',
  qualityRequirement: 'good-enough',
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0,
}

describe('escapeHtml', () => {
  it('turns tags and quotes into harmless text', () => {
    expect(escapeHtml('<script>"x"&\'y\'</script>')).toBe(
      '&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;',
    )
  })
})

describe('renderSharePage', () => {
  it('shows the savings figure and the link preview tags', () => {
    const html = renderSharePage([line], 'https://meterline.example', 'abcdefghijklmnop')

    expect(html).toContain('$276')
    expect(html).toContain('property="og:title"')
    expect(html).toContain('name="twitter:card"')
    expect(html).toContain('Claude Fable 5.2')
  })

  it('is honest when there is nothing to save', () => {
    const small = { ...line, requestsPerMonth: 1_000, currentModelId: 'claude-haiku-5-5', qualityRequirement: 'cheapest' as const }
    const html = renderSharePage([small], 'https://meterline.example', 'abcdefghijklmnop')

    expect(html).toContain('already efficient')
  })
})
