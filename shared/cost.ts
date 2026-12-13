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

  // Some models charge more when a prompt is very long.
  const isLongPrompt =
    price.longPrompt &&
    workload.inputTokens > price.longPrompt.aboveTokens

  const rate = isLongPrompt ? price.longPrompt! : price

  const cachedShare = workload.cachedShare ?? 0

  const cachedPrice =
    rate.cachedInputPerMillion ?? rate.inputPerMillion

  const averageInputPrice =
    (1 - cachedShare) * rate.inputPerMillion +
    cachedShare * cachedPrice

  const inputCost =
    (totalInputTokens / ONE_MILLION) * averageInputPrice

  const outputCost =
    (totalOutputTokens / ONE_MILLION) * rate.outputPerMillion

  return inputCost + outputCost
}