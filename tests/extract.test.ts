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

  it('marks values the AI estimated so the user can review them', () => {
    const [line] = cleanExtraction({
      workloads: [{ ...good, inputTokens: 300, inferred: ['inputTokens', 'nonsense'] }],
    })

    expect(line.inputTokens).toBe(300)
    expect(line.inferredFields).toEqual(['inputTokens'])
    expect(line.notes.join(' ')).toContain('estimated by the AI')
  })

  it('gives one note per field, even if the AI also marked it as estimated', () => {
    const [line] = cleanExtraction({
      workloads: [{ ...good, inputTokens: null, inferred: ['inputTokens'] }],
    })
    const about = line.notes.filter((note) => note.startsWith('Input tokens'))

    expect(about).toHaveLength(1)
  })
})
