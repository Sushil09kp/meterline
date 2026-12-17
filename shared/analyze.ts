import { monthlyCost } from './cost.js'
import type { Model, Tier, Workload } from './types'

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

  const recommended = cheapest(eligibleModels)
  const modelChanged = recommended !== current


  const routedShare = 0

  const currentCost = listCost(current)
  const afterModel = listCost(recommended)
  const afterCaching = cachedCost(recommended)
  const afterBatch = batchedCost(recommended)


  const finalCost = afterBatch

  const modelSaving = currentCost - afterModel

  return {
    recommended,
    routedShare,
    currentCost,
    downgradeSaving: modelChanged ? modelSaving : 0,
    routingSaving: 0,
    cachingSaving: afterModel - afterCaching,
    batchSaving: afterCaching - afterBatch,
    committedSaving: 0,
    finalCost,
  }
}