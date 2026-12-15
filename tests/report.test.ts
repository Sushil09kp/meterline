import { describe, expect, it } from 'vitest'
import { analyzeLine } from '../shared/analyze'
import { explainChoice, savingsStatus, topOptions } from '../shared/report'
import type { Model } from '../shared/types'

// Made-up models and prices for testing only
const big: Model = {
  name: 'big',
  tier: 3,
  price: { inputPerMillion: 10, outputPerMillion: 40 },
}
const mid: Model = {
  name: 'mid',
  tier: 2,
  price: { inputPerMillion: 3, outputPerMillion: 12 },
}
const small: Model = {
  name: 'small',
  tier: 1,
  price: { inputPerMillion: 1, outputPerMillion: 4 },
}

const workload = { requestsPerMonth: 10_000, inputTokens: 1_000, outputTokens: 500 }

describe('savingsStatus', () => {
  it('only offers a call above $1,000 a month', () => {
    expect(savingsStatus(1000)).toBe('normal')
    expect(savingsStatus(1000.01)).toBe('book-call')
  })

  it('says honestly that the setup is efficient under $50', () => {
    expect(savingsStatus(49.99)).toBe('efficient')
    expect(savingsStatus(50)).toBe('normal')
  })
})

describe('explainChoice', () => {
  it('says to keep the model when nothing cheaper is allowed', () => {
    const result = analyzeLine(workload, small, [big, mid, small], 1)

    expect(explainChoice(small, result)).toContain('Keep small')
  })

  it('names the new model when switching', () => {
    const result = analyzeLine(workload, big, [big, mid, small], 2)

    expect(explainChoice(big, result)).toContain('Switch to mid')
  })
})

describe('topOptions', () => {
  it('lists the cheapest allowed models first and skips weaker ones', () => {
    const options = topOptions(workload, big, [big, mid, small], 2)

    expect(options.map((option) => option.model.name)).toEqual(['mid', 'big'])
    expect(options[0].saving).toBeGreaterThan(0)
  })

  it('never returns more than three models', () => {
    const extra = { ...mid, name: 'mid2' }
    const options = topOptions(workload, big, [big, mid, extra, small], 1)

    expect(options).toHaveLength(3)
  })
})