import type { Model } from './types'

export type ListedModel = Model & {
  id: string
  provider: string
}

export const PRICES_CHECKED_ON = '2026-12-13'

export const SOURCES = {
  Anthropic: 'https://platform.claude.com/docs/en/about-claude/pricing',
}

export const MODELS: ListedModel[] = [
  {
    id: 'claude-fable-5-2',
    provider: 'Anthropic',
    name: 'Claude Fable 5.2',
    tier: 3,
    price: {
      inputPerMillion: 8,
      outputPerMillion: 40,
      cachedInputPerMillion: 0.2,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'claude-opus-5-5',
    provider: 'Anthropic',
    name: 'Claude Opus 5.5',
    tier: 3,
    price: {
      inputPerMillion: 4,
      outputPerMillion: 20,
      cachedInputPerMillion: 0.2,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'claude-sonnet-5-5',
    provider: 'Anthropic',
    name: 'Claude Sonnet 5.5',
    tier: 2,
    price: {
      inputPerMillion: 2,
      outputPerMillion: 10,
      cachedInputPerMillion: 0.1,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'claude-haiku-5-5',
    provider: 'Anthropic',
    name: 'Claude Haiku 5.5',
    tier: 1,
    price: {
      inputPerMillion: 0.1,
      outputPerMillion: 0.5,
      cachedInputPerMillion: 0.01,
      longPrompt: {
        aboveTokens: 100_000,
        inputPerMillion: 0.5,
        outputPerMillion: 2.5,
        cachedInputPerMillion: 0.05,
      },
    },
    batchDiscount: 0.5,
  },
]