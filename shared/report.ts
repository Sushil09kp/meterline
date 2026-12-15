import { monthlyCost } from './cost'
import type { analyzeLine } from './analyze'
import type { Model, Tier, Workload } from './types'

export const BOOK_CALL_ABOVE = 1000 // dollars saved per month
export const EFFICIENT_BELOW = 50

export type SavingsStatus = 'book-call' | 'efficient' | 'normal'
export type LineResult = ReturnType<typeof analyzeLine>

export function savingsStatus(monthlySavings: number): SavingsStatus {
  if (monthlySavings > BOOK_CALL_ABOVE) return 'book-call'
  if (monthlySavings < EFFICIENT_BELOW) return 'efficient'
  return 'normal'
}

const TIER_NAMES: Record<Tier, string> = {
  1: 'small',
  2: 'mid-range',
  3: 'frontier',
}

// One plain sentence that says why we recommend what we recommend.
export function explainChoice(current: Model, result: LineResult): string {
  if (result.routingSaving > 0) {
    const share = Math.round(result.routedShare * 100)
    return `Keep ${current.name} for hard requests and send about ${share}% of simple ones to a cheaper model.`
  }

  if (result.recommended.name === current.name) {
    return `Keep ${current.name}: no cheaper model meets your quality requirement.`
  }

  const tier = TIER_NAMES[result.recommended.tier]
  return `Switch to ${result.recommended.name}, a ${tier} model that meets your quality requirement for less.`
}

function tradeOff(current: Model, option: Model): string {
  if (option.name === current.name) return 'Your current model.'
  if (option.tier === current.tier) return 'Same quality tier, lower price.'
  if (option.tier < current.tier) {
    return 'Cheaper, but a lower tier. Test it on your own prompts first.'
  }
  return 'A higher tier than you use today.'
}

// The three cheapest models that meet the quality requirement, at list price.
export function topOptions(
  workload: Workload,
  current: Model,
  models: Model[],
  minTier: Tier
) {
  const uncached = { ...workload, cachedShare: 0 }
  const currentCost = monthlyCost(uncached, current.price)

  return [current, ...models.filter((model) => model.name !== current.name)]
    .filter((model) => model.tier >= minTier)
    .map((model) => {
      const cost = monthlyCost(uncached, model.price)
      return {
        model,
        monthlyCost: cost,
        saving: currentCost - cost,
        tradeOff: tradeOff(current, model),
      }
    })
    .sort((a, b) => a.monthlyCost - b.monthlyCost)
    .slice(0, 3)
}