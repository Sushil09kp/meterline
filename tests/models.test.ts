import { describe, expect, it } from 'vitest'
import { MODELS } from '../shared/models'

describe('model catalog', () => {
  it('contains all required providers', () => {
    const providers = new Set(
      MODELS.map((model) => model.provider)
    )

    const requiredProviders = [
      'Anthropic',
      'OpenAI',
      'Google',
      'Mistral',
      'DeepSeek',
    ]

    for (const provider of requiredProviders) {
      expect(providers.has(provider)).toBe(true)
    }

    const hasHostedOpenWeightProvider = [
      'Groq',
      'Together',
    ].some((provider) => providers.has(provider))

    expect(hasHostedOpenWeightProvider).toBe(true)
  })

  it('has a valid batch discount when one is provided', () => {
    for (const model of MODELS) {
      if (model.batchDiscount !== undefined) {
        expect(model.batchDiscount).toBeGreaterThan(0)
        expect(model.batchDiscount).toBeLessThanOrEqual(1)
      }
    }
  })

it('has the expected model tiers for every provider', () => {
    const providers = new Set(
      MODELS.map((model) => model.provider)
    )

    for (const provider of providers) {
      const tiers = MODELS
        .filter((model) => model.provider === provider)
        .map((model) => model.tier)

      expect(tiers).toContain(3)
      expect(tiers).toContain(1)

      // DeepSeek currently has only two API models.
      if (provider !== 'DeepSeek') {
        expect(tiers).toContain(2)
      }
    }
  })
})