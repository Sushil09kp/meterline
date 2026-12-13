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

  const cachedShare = workload.cachedShare ?? 0

  const cachedPrice =
  price.cachedInputPerMillion ?? price.inputPerMillion

  const averageInputPrice =
  (1 - cachedShare) * price.inputPerMillion +
  cachedShare * cachedPrice

  const inputCost =
  (totalInputTokens / ONE_MILLION) * averageInputPrice

  const outputCost =
    (totalOutputTokens / ONE_MILLION) * price.outputPerMillion

  return inputCost + outputCost
}