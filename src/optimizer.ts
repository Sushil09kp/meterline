import { MODELS } from '../shared/models'
import { analyzeLine } from '../shared/analyze'
import { topOptions } from '../shared/report'
import type { Tier } from '../shared/types'
import type { FormLine } from './form'

const QUALITY_TO_TIER: Record<FormLine['qualityRequirement'], Tier> = {
  frontier: 3,
  'good-enough': 2,
  cheapest: 1,
}

// Turns what the user typed into the shapes the engine expects.
function prepareLine(line: FormLine) {
  const current = MODELS.find((model) => model.id === line.currentModelId)

  if (!current) {
    throw new Error('Selected model was not found')
  }

  const workload = {
    requestsPerMonth: line.requestsPerMonth,
    inputTokens: line.inputTokens,
    outputTokens: line.outputTokens,
    cachedShare: line.repeatedPrefixPercent / 100,
    batchShare: line.batchEligiblePercent / 100,
  }

  return { current, workload, minTier: QUALITY_TO_TIER[line.qualityRequirement] }
}

export function optimizeLine(line: FormLine) {
  const { current, workload, minTier } = prepareLine(line)

  return analyzeLine(workload, current, MODELS, minTier)
}

export function optionsForLine(line: FormLine) {
  const { current, workload, minTier } = prepareLine(line)

  return topOptions(workload, current, MODELS, minTier)
}