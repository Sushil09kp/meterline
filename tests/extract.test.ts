import { describe, expect, it } from 'vitest'
import { cleanExtraction } from '../src/extract'

const good = {
  currentModelId: 'claude-opus-5-5',
  requestsPerMonth: 50_000,
  inputTokens: 800,
  outputTokens: 200,
  taskType: 'classification',
  qualityRequirement: 'cheapest',
  repeatedPrefixPercent: 40,
  batchEligiblePercent: 25,
}

describe('cleanExtraction', () => {
  it('keeps a valid answer unchanged and adds no notes', () => {
    const [line] = cleanExtraction({ workloads: [good] })

    expect(line).toMatchObject(good)
    expect(line.notes).toEqual([])
  })

  it('flags an unknown model instead of trusting it', () => {
    const [line] = cleanExtraction({ workloads: [{ ...good, currentModelId: 'gpt-99' }] })

    expect(line.currentModelId).not.toBe('gpt-99')
    expect(line.notes.join(' ')).toContain('which model')
  })

  it('limits percentages to 0-100 and rejects negative numbers', () => {
    const [line] = cleanExtraction({
      workloads: [{ ...good, repeatedPrefixPercent: 400, requestsPerMonth: -5 }],
    })

    expect(line.repeatedPrefixPercent).toBe(100)
    expect(line.requestsPerMonth).toBe(0)
  })

  it('replaces text where a number is expected and says so', () => {
    const [line] = cleanExtraction({ workloads: [{ ...good, inputTokens: 'lots' }] })

    expect(line.inputTokens).toBe(1000)
    expect(line.notes.join(' ')).toContain('Input tokens')
  })

  it('returns nothing for garbage and caps the number of workloads', () => {
    expect(cleanExtraction('hello')).toEqual([])
    expect(cleanExtraction({ workloads: 'no' })).toEqual([])
    expect(cleanExtraction({ workloads: Array(50).fill(good) })).toHaveLength(10)
  })
})