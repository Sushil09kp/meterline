export type ModelPrice = {
  inputPerMillion: number
  outputPerMillion: number
  cachedInputPerMillion?: number
}

export type Workload = {
  requestsPerMonth: number
  inputTokens: number
  outputTokens: number
  cachedShare?: number
}

export type Tier = 1 | 2 | 3

export type Model = {
  name: string
  tier: Tier
  price: ModelPrice
}