import { describe, expect, it } from 'vitest'
import { MODELS } from '../shared/models'
import { analyzeSaved, summarize, type SavedLine } from '../shared/summary'

const base: SavedLine = {
  currentModelId: 'claude-fable-5-2',
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  taskType: 'chat',
  qualityRequirement: 'good-enough',
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0,
}

describe('summarize', () => {
  it('adds up the lines and the yearly figure is twelve months', () => {
    const lines = [base, { ...base, requestsPerMonth: 20_000 }]
    const total = summarize(lines)
    const separate = lines.map(analyzeSaved)

    expect(total.currentMonthlyCost).toBeCloseTo(separate[0].currentCost + separate[1].currentCost)
    expect(total.yearlySavings).toBeCloseTo(total.monthlySavings * 12)
  })

  it('has levers that add up to the monthly savings', () => {
    const { levers, monthlySavings } = summarize([
      { ...base, repeatedPrefixPercent: 50, batchEligiblePercent: 50 },
    ])
    const sum = Object.values(levers).reduce((a, b) => a + b, 0)

    expect(sum).toBeCloseTo(monthlySavings)
  })

  it('throws for a model that is not in the price list', () => {
    expect(() => summarize([{ ...base, currentModelId: 'nope' }])).toThrow()
    expect(MODELS.some((model) => model.id === 'nope')).toBe(false)
  })
})
