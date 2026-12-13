import { monthlyCost } from './cost'
import type { Model, Tier, Workload } from './types'

export function analyzeLine(
  workload: Workload,
  current: Model,
  models: Model[],
  minTier: Tier
) {
  // First calculate costs without caching.
  const uncached = { ...workload, cachedShare: 0 }

  const costOf = (model: Model) =>
    monthlyCost(uncached, model.price)

  // Keep only models that meet the minimum quality tier.
  const goodEnough = [current, ...models].filter(
    (model) => model.tier >= minTier
  )

  if (goodEnough.length === 0) {
    throw new Error('No model meets the minimum required tier')
  }

  // Select the cheapest eligible model.
  const recommended = goodEnough.reduce(
    (best, model) =>
      costOf(model) < costOf(best) ? model : best
  )

  // Calculate caching savings using the recommended model.
  const currentCost = costOf(current)
  const switchedCost = costOf(recommended)
  const finalCost = monthlyCost(workload, recommended.price)

  return {
    recommended,
    currentCost,
    downgradeSaving: currentCost - switchedCost,
    cachingSaving: switchedCost - finalCost,
    finalCost,
  }
}