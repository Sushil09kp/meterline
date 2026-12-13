import type { Model } from './types'

export type ListedModel = Model & {
  id: string
  provider: string
}

export const PRICES_CHECKED_ON = '2026-12-13'

export const SOURCES = {
  Anthropic: 'https://platform.claude.com/docs/en/about-claude/pricing',
  OpenAI: 'https://developers.openai.com/api/docs/pricing',
  Google: 'https://ai.google.dev/gemini-api/docs/pricing',
  Mistral: 'https://docs.mistral.ai/inference/pricing',
  DeepSeek: 'https://api-docs.deepseek.com/quick_start/pricing/',
  Groq: 'https://console.groq.com/docs/models',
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
  {
    id: 'gpt-6.3-astra',
    provider: 'OpenAI',
    name: 'GPT-6.3 Astra',
    tier: 3,
    price: {
      inputPerMillion: 8,
      outputPerMillion: 40,
      cachedInputPerMillion: 0.4,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'gpt-6.2-sol',
    provider: 'OpenAI',
    name: 'GPT-6.2 Sol',
    tier: 2,
    price: {
      inputPerMillion: 2,
      outputPerMillion: 10,
      cachedInputPerMillion: 0.1,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'gpt-6.1-terra',
    provider: 'OpenAI',
    name: 'GPT-6.1 Terra',
    tier: 2,
    price: {
      inputPerMillion: 1,
      outputPerMillion: 5,
      cachedInputPerMillion: 0.05,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'gpt-6-luna',
    provider: 'OpenAI',
    name: 'GPT-6 Luna',
    tier: 1,
    price: {
      inputPerMillion: 0.1,
      outputPerMillion: 0.5,
      cachedInputPerMillion: 0.01,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'gemini-2.5-flash-lite',
    provider: 'Google',
    name: 'Gemini 2.5 Flash-Lite',
    tier: 1,
    price: {
      inputPerMillion: 0.1,
      outputPerMillion: 0.4,
      cachedInputPerMillion: 0.01,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'gemini-2.5-flash',
    provider: 'Google',
    name: 'Gemini 2.5 Flash',
    tier: 2,
    price: {
      inputPerMillion: 0.3,
      outputPerMillion: 2.5,
      cachedInputPerMillion: 0.03,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'gemini-2.5-pro',
    provider: 'Google',
    name: 'Gemini 2.5 Pro',
    tier: 3,
    price: {
      inputPerMillion: 1.25,
      outputPerMillion: 10,
      cachedInputPerMillion: 0.125,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'mistral-large-4',
    provider: 'Mistral',
    name: 'Mistral Large 4',
    tier: 3,
    price: {
      inputPerMillion: 0.7,
      outputPerMillion: 2.1,
      cachedInputPerMillion: 0.07,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'mistral-small-4',
    provider: 'Mistral',
    name: 'Mistral Small 4',
    tier: 2,
    price: {
      inputPerMillion: 0.15,
      outputPerMillion: 0.6,
        cachedInputPerMillion: 0.015,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'ministral-3-3b',
    provider: 'Mistral',
    name: 'Ministral 3 3B',
    tier: 1,
    price: {
      inputPerMillion: 0.1,
      outputPerMillion: 0.1,
        cachedInputPerMillion: 0.01,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'deepseek-v4-pro',
    provider: 'DeepSeek',
    name: 'DeepSeek V4 Pro',
    tier: 3,
    price: {
      inputPerMillion: 1.32,
      outputPerMillion: 3.96,
      cachedInputPerMillion: 0.044,
    },
    batchDiscount: 0,
  },
  {
    id: 'deepseek-flash',
    provider: 'DeepSeek',
    name: 'DeepSeek V4.1 Flash',
    tier: 1,
    price: {
      inputPerMillion: 0.3,
      outputPerMillion: 1.2,
      cachedInputPerMillion: 0.006,
    },
    batchDiscount: 0,
  },
  {
    id: 'openai-gpt-oss-120b-groq',
    provider: 'Groq',
    name: 'GPT OSS 120B (Groq)',
    tier: 3,
    price: {
      inputPerMillion: 0.33,
      outputPerMillion: 0.71,
      cachedInputPerMillion: 0.17,
    },
    batchDiscount: 0.5,
  },
  {
    id: 'qwen-qwen3-8-27b-groq',
    provider: 'Groq',
    name: 'Qwen 3.8 27B (Groq)',
    tier: 2,
    price: {
      inputPerMillion: 0.8,
      outputPerMillion: 4,
    },
    batchDiscount: 0,
  },
  {
    id: 'openai-gpt-oss-20b-groq',
    provider: 'Groq',
    name: 'GPT OSS 20B (Groq)',
    tier: 1,
    price: {
      inputPerMillion: 0.17,
      outputPerMillion: 0.36,
      cachedInputPerMillion: 0.09,
    },
    batchDiscount: 0.5,
  },
]