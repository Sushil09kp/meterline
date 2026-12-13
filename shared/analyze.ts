import { monthlyCost } from './cost'
import type { Model, Tier, Workload } from './types'

const ROUTED_SHARE = 0.3 // Assumed share of easy requests
const COMMITTED_DISCOUNT = 0.2 // Meterline's flat discount

export function analyzeLine(
  workload: Workload,
  current: Model,
  models: Model[],
  minTier: Tier
) {
  const uncached = { ...workload, cachedShare: 0 }

  const listCost = (model: Model) =>
    monthlyCost(uncached, model.price)

  const cachedCost = (model: Model) =>
    monthlyCost(workload, model.price)

  const batchedCost = (model: Model) => {
    const discount =
      (workload.batchShare ?? 0) * (model.batchDiscount ?? 0)

    return cachedCost(model) * (1 - discount)
  }

  const eligibleModels = [current, ...models].filter(
    (model) => model.tier >= minTier
  )

  if (eligibleModels.length === 0) {
    throw new Error('No model meets the minimum required tier')
  }

  const cheapest = (options: Model[]) =>
    options.reduce((best, model) =>
      listCost(model) < listCost(best) ? model : best
    )

  // Step 1: Downgrade or route easy requests.
  const recommended = cheapest(eligibleModels)
  const smallModel = cheapest([current, ...models])

  const isDowngrade = recommended !== current

  const routedShare =
    !isDowngrade && smallModel.tier < minTier
      ? ROUTED_SHARE
      : 0

  const blend = (costOf: (model: Model) => number) =>
    (1 - routedShare) * costOf(recommended) +
    routedShare * costOf(smallModel)

  // Each optimization starts from the previous bill.
  const currentCost = listCost(current)
  const afterModel = blend(listCost)
  const afterCaching = blend(cachedCost)
  const afterBatch = blend(batchedCost)
  const finalCost = afterBatch * (1 - COMMITTED_DISCOUNT)

  const modelSaving = currentCost - afterModel

  return {
    recommended,
    routedShare,
    currentCost,
    downgradeSaving: isDowngrade ? modelSaving : 0,
    routingSaving: isDowngrade ? 0 : modelSaving,
    cachingSaving: afterModel - afterCaching,
    batchSaving: afterCaching - afterBatch,
    committedSaving: afterBatch - finalCost,
    finalCost,
  }
}