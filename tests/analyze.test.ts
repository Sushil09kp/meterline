import { describe, expect, it } from 'vitest'
import { analyzeLine } from '../shared/analyze'
import type { Model } from '../shared/types'

// Made-up models and prices for testing only
const big: Model = {
  name: 'big',
  tier: 3,
  price: {
    inputPerMillion: 10,
    outputPerMillion: 40,
    cachedInputPerMillion: 5,
  },
}

const small: Model = {
  name: 'small',
  tier: 1,
  price: {
    inputPerMillion: 1,
    outputPerMillion: 4,
    cachedInputPerMillion: 0.1,
  },
}

const workload = {
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  cachedShare: 0.5,
}

describe('analyzeLine', () => {
  it('does not double count downgrade and caching', () => {
    const result = analyzeLine(workload, big, [big, small], 1)

    expect(result.downgradeSaving).toBeCloseTo(270)
    expect(result.cachingSaving).toBeCloseTo(4.5)
    expect(result.finalCost).toBeCloseTo(25.5)
  })

  it('keeps the current model when a flagship is required', () => {
    const result = analyzeLine(workload, big, [big, small], 3)

    expect(result.recommended.name).toBe('big')
    expect(result.downgradeSaving).toBe(0)
    expect(result.cachingSaving).toBeCloseTo(25)
  })
})