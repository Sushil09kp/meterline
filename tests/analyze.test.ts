import { describe, expect, it } from 'vitest'
import { analyzeLine } from '../shared/analyze'
import type { Model } from '../shared/types'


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
  it('calculates model, caching and batch savings without unsupported discounts', () => {
    const result = analyzeLine(workload, big, [big, small], 1)

    expect(result.recommended.name).toBe('small')
    expect(result.downgradeSaving).toBeCloseTo(270)
    expect(result.cachingSaving).toBeCloseTo(4.5)
    expect(result.batchSaving).toBeCloseTo(5.1)
    expect(result.routingSaving).toBe(0)
    expect(result.committedSaving).toBe(0)
    expect(result.finalCost).toBeCloseTo(20.4)
  })

  it('never routes below the required quality tier', () => {
    const result = analyzeLine(workload, big, [big, small], 3)

    expect(result.recommended.name).toBe('big')
    expect(result.recommended.tier).toBeGreaterThanOrEqual(3)
    expect(result.routedShare).toBe(0)
    expect(result.routingSaving).toBe(0)
  })

  it('does not assume a committed-use discount', () => {
    const result = analyzeLine(workload, big, [big, small], 3)

    expect(result.committedSaving).toBe(0)
    expect(result.finalCost).toBeCloseTo(220)
  })

  it('has savings levers that add up to total savings', () => {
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