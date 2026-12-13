export type ModelPrice = {
  inputPerMillion: number
  outputPerMillion: number
  cachedInputPerMillion?: number
  longPrompt?: ModelPrice & { aboveTokens: number }
}

export type Workload = {
  requestsPerMonth: number
  inputTokens: number
  outputTokens: number
  cachedShare?: number
  batchShare?: number // 0 to 1
}

export type Tier = 1 | 2 | 3

export type Model = {
  name: string
  tier: Tier
  price: ModelPrice
  batchDiscount?: number // 0.5 means half price
}