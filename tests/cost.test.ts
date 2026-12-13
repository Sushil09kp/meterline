import { describe, expect, it } from 'vitest'
import { monthlyCost } from '../shared/cost'

// Example prices for testing only
const price = {
  inputPerMillion: 2,
  outputPerMillion: 10,
}

describe('monthlyCost', () => {
  it('adds input cost and output cost', () => {
    const workload = {
      requestsPerMonth: 10_000,
      inputTokens: 1_000,
      outputTokens: 500,
    }

    expect(monthlyCost(workload, price)).toBe(70)
  })

  it('is zero when there are no requests', () => {
    const workload = {
      requestsPerMonth: 0,
      inputTokens: 1_000,
      outputTokens: 500,
    }

    expect(monthlyCost(workload, price)).toBe(0)
  })
})