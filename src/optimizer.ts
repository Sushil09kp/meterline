import { MODELS } from '../shared/models'
import { analyzeLine } from '../shared/analyze'
import type { Tier } from '../shared/types'
import type { FormLine } from './form'

const QUALITY_TO_TIER: Record<FormLine['qualityRequirement'], Tier> = {
  frontier: 3,
  'good-enough': 2,
  cheapest: 1,
}

export function optimizeLine(line: FormLine) {
  const currentModel = MODELS.find(
    (model) => model.id === line.currentModelId
  )

  if (!currentModel) {
    throw new Error('Selected model was not found')
  }

  const workload = {
    requestsPerMonth: line.requestsPerMonth,
    inputTokens: line.inputTokens,
    outputTokens: line.outputTokens,
    cachedShare: line.repeatedPrefixPercent / 100,
    batchShare: line.batchEligiblePercent / 100,
  }

  const minTier = QUALITY_TO_TIER[line.qualityRequirement]

  return analyzeLine(
    workload,
    currentModel,
    MODELS,
    minTier
  )
}