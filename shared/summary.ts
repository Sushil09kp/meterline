import { analyzeLine } from './analyze.js'
import { MODELS } from './models.js'
import type { Tier } from './types.js'

export const TASK_TYPES = [
  'chat',
  'classification',
  'summarization',
  'code-generation',
  'rag',
  'agentic',
] as const

export const QUALITY_LEVELS = ['frontier', 'good-enough', 'cheapest'] as const

export type TaskType = (typeof TASK_TYPES)[number]
export type QualityRequirement = (typeof QUALITY_LEVELS)[number]

// One workload, exactly as it is saved and shared. It has no id and no private data.
export type SavedLine = {
  currentModelId: string
  requestsPerMonth: number
  inputTokens: number
  outputTokens: number
  taskType: TaskType
  qualityRequirement: QualityRequirement
  repeatedPrefixPercent: number
  batchEligiblePercent: number
}

const QUALITY_TO_TIER: Record<QualityRequirement, Tier> = {
  frontier: 3,
  'good-enough': 2,
  cheapest: 1,
}

// Turns what the user typed into the shapes the engine expects.
export function prepareLine(line: SavedLine) {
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

export function analyzeSaved(line: SavedLine) {
  const { current, workload, minTier } = prepareLine(line)

  return analyzeLine(workload, current, MODELS, minTier)
}

// The totals for a whole report. The server uses this, so nobody can save made-up savings.
export function summarize(lines: SavedLine[]) {
  const results = lines.map(analyzeSaved)
  const sum = (pick: (item: (typeof results)[number]) => number) =>
    results.reduce((total, item) => total + pick(item), 0)

  const currentMonthlyCost = sum((item) => item.currentCost)
  const optimizedMonthlyCost = sum((item) => item.finalCost)
  const monthlySavings = currentMonthlyCost - optimizedMonthlyCost

  return {
    results,
    currentMonthlyCost,
    optimizedMonthlyCost,
    monthlySavings,
    yearlySavings: monthlySavings * 12,
    levers: {
      modelSwitch: sum((item) => item.downgradeSaving),
      routing: sum((item) => item.routingSaving),
      caching: sum((item) => item.cachingSaving),
      batch: sum((item) => item.batchSaving),
      discount: sum((item) => item.committedSaving),
    },
  }
}
