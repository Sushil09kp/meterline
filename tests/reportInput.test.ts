import { describe, expect, it } from 'vitest'
import { cleanReportLines, MAX_LINES } from '../shared/reportInput'
import { MODELS } from '../shared/models'

const good = {
  currentModelId: MODELS[0].id,
  requestsPerMonth: 10_000,
  inputTokens: 1_000,
  outputTokens: 500,
  taskType: 'chat',
  qualityRequirement: 'good-enough',
  repeatedPrefixPercent: 20,
  batchEligiblePercent: 10,
}

describe('cleanReportLines', () => {
  it('accepts a valid report', () => {
    expect(cleanReportLines([good])).toEqual([good])
  })

  it('keeps only the known fields', () => {
    const [line] = cleanReportLines([{ ...good, email: 'a@b.com', id: 'x' }]) ?? []

    expect(line).toEqual(good)
  })

  it('rejects anything that is not a list of 1 to 10 lines', () => {
    expect(cleanReportLines(undefined)).toBeNull()
    expect(cleanReportLines('hello')).toBeNull()
    expect(cleanReportLines([])).toBeNull()
    expect(cleanReportLines(Array(MAX_LINES + 1).fill(good))).toBeNull()
  })

  it('rejects an unknown model, task type or quality', () => {
    expect(cleanReportLines([{ ...good, currentModelId: 'gpt-fake' }])).toBeNull()
    expect(cleanReportLines([{ ...good, taskType: 'dancing' }])).toBeNull()
    expect(cleanReportLines([{ ...good, qualityRequirement: 'best' }])).toBeNull()
  })

  it('rejects numbers that are negative, huge, or not numbers', () => {
    expect(cleanReportLines([{ ...good, requestsPerMonth: -1 }])).toBeNull()
    expect(cleanReportLines([{ ...good, requestsPerMonth: 1e12 }])).toBeNull()
    expect(cleanReportLines([{ ...good, inputTokens: '1000' }])).toBeNull()
    expect(cleanReportLines([{ ...good, outputTokens: NaN }])).toBeNull()
    expect(cleanReportLines([{ ...good, repeatedPrefixPercent: 101 }])).toBeNull()
  })

  it('rejects the whole report when one line is bad', () => {
    expect(cleanReportLines([good, { ...good, inputTokens: -5 }])).toBeNull()
  })
})
