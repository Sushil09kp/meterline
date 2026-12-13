import type { ModelPrice, Workload } from './types'

const ONE_MILLION = 1_000_000

export function monthlyCost(
  workload: Workload,
  price: ModelPrice
): number {
  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens

  const inputCost =
    (totalInputTokens / ONE_MILLION) * price.inputPerMillion

  const outputCost =
    (totalOutputTokens / ONE_MILLION) * price.outputPerMillion

  return inputCost + outputCost
}