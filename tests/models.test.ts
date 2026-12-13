import { describe, expect, it } from 'vitest'
import { MODELS } from '../shared/models'

describe('model catalog', () => {
  it('contains models from all three providers', () => {
    const providers = new Set(
      MODELS.map((model) => model.provider)
    )

    expect(providers).toEqual(
      new Set(['Anthropic', 'OpenAI', 'Google'])
    )
  })

  it('has a valid batch discount when one is provided', () => {
    for (const model of MODELS) {
      if (model.batchDiscount !== undefined) {
        expect(model.batchDiscount).toBeGreaterThan(0)
        expect(model.batchDiscount).toBeLessThanOrEqual(1)
      }
    }
  })
})