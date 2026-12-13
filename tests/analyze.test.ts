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
  batchDiscount: 0.5,
}

const small: Model = {
  name: 'small',
  tier: 1,
  price: {
    inputPerMillion: 1,
    outputPerMillion: 4,
    cachedInputPerMillion: 0.1,
  },
  batchDiscount: 0.5,
}

const workload = {
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  cachedShare: 0.5,
  batchShare: 0.4,
}

describe('analyzeLine', () => {
  it('does not double count the levers', () => {
    const result = analyzeLine(workload, big, [big, small], 1)

    expect(result.downgradeSaving).toBeCloseTo(270)
    expect(result.cachingSaving).toBeCloseTo(4.5)
    expect(result.batchSaving).toBeCloseTo(5.1)
    expect(result.committedSaving).toBeCloseTo(4.08)
    expect(result.finalCost).toBeCloseTo(16.32)
  })

  it('routes only easy requests when a flagship is required', () => {
    const result = analyzeLine(workload, big, [big, small], 3)

    expect(result.recommended.name).toBe('big')
    expect(result.downgradeSaving).toBe(0)
    expect(result.routingSaving).toBeCloseTo(81)
  })

  it('has levers that add up to the total saving', () => {
    const result = analyzeLine(workload, big, [big, small], 3)

    const levers =
      result.downgradeSaving +
      result.routingSaving +
      result.cachingSaving +
      result.batchSaving +
      result.committedSaving

    expect(levers).toBeCloseTo(result.currentCost - result.finalCost)
  })
})