import { describe, expect, it } from 'vitest'
import { MODELS } from '../shared/models'
import { optimizeLine } from '../src/optimizer'
import { newLine } from '../src/form'

describe('optimizer', () => {
  it('returns a valid optimization result', () => {
    const line = newLine()

    const result = optimizeLine(line)

    expect(result.currentCost).toBeGreaterThanOrEqual(0)
    expect(result.finalCost).toBeGreaterThanOrEqual(0)
    expect(result.recommended).toBeDefined()
  })

  it('finds the selected current model', () => {
    const line = newLine()
    line.currentModelId = MODELS[1].id

    const result = optimizeLine(line)

    expect(result.currentCost).toBeGreaterThan(0)
  })

  it('uses the cheapest tier when requested', () => {
    const line = newLine()
    line.qualityRequirement = 'cheapest'

    const result = optimizeLine(line)

    expect(result.recommended.tier).toBe(1)
  })

  it('uses frontier tier when requested', () => {
    const line = newLine()
    line.qualityRequirement = 'frontier'

    const result = optimizeLine(line)

    expect(result.recommended.tier).toBe(3)
  })

  it('throws when the selected model does not exist', () => {
    const line = newLine()
    line.currentModelId = 'invalid-model-id'

    expect(() => optimizeLine(line)).toThrow(
      'Selected model was not found'
    )
  })
})
describe('frontier requirement', () => {
  it('never recommends a non-frontier model', () => {
    const line = newLine()
    line.qualityRequirement = 'frontier'

    const result = optimizeLine(line)

    expect(result.recommended.tier).toBe(3)
  })
})