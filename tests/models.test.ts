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

it('has a batch discount from 0 to 1 for every model', () => {
  for (const model of MODELS) {
    expect(model.batchDiscount, model.name).toBeDefined()
    expect(model.batchDiscount).toBeGreaterThanOrEqual(0)
    expect(model.batchDiscount).toBeLessThanOrEqual(1)
  }
})

it('gives the three major labs a model in every tier', () => {
  for (const provider of ['Anthropic', 'OpenAI', 'Google']) {
    const tiers = MODELS
      .filter((model) => model.provider === provider)
      .map((model) => model.tier)

    expect(tiers, provider).toContain(3)
    expect(tiers, provider).toContain(2)
    expect(tiers, provider).toContain(1)
  }
})

describe('frontier tier', () => {
  it('is limited to the flagship models of the three major labs', () => {
    const frontier = MODELS
      .filter((model) => model.tier === 3)
      .map((model) => model.id)

    expect(frontier.sort()).toEqual([
      'claude-fable-5-2',
      'claude-opus-5-5',
      'gemini-4-carbon',
      'gpt-6.3-astra',
    ])
  })
})
})