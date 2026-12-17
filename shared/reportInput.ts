import { MODELS } from './models.js'
import { QUALITY_LEVELS, TASK_TYPES, type SavedLine } from './summary.js'

export const MAX_LINES = 10
const MAX_REQUESTS = 1_000_000_000
const MAX_TOKENS = 2_000_000

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function inRange(value: unknown, max: number): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= max
}

function cleanLine(raw: unknown): SavedLine | null {
  if (!isRecord(raw)) return null

  const model = MODELS.find((item) => item.id === raw.currentModelId)
  const taskType = TASK_TYPES.find((item) => item === raw.taskType)
  const quality = QUALITY_LEVELS.find((item) => item === raw.qualityRequirement)

  if (!model || !taskType || !quality) return null
  if (!inRange(raw.requestsPerMonth, MAX_REQUESTS)) return null
  if (!inRange(raw.inputTokens, MAX_TOKENS)) return null
  if (!inRange(raw.outputTokens, MAX_TOKENS)) return null
  if (!inRange(raw.repeatedPrefixPercent, 100)) return null
  if (!inRange(raw.batchEligiblePercent, 100)) return null

  // We copy only the known fields, so nothing extra can be stored.
  return {
    currentModelId: model.id,
    requestsPerMonth: raw.requestsPerMonth,
    inputTokens: raw.inputTokens,
    outputTokens: raw.outputTokens,
    taskType,
    qualityRequirement: quality,
    repeatedPrefixPercent: raw.repeatedPrefixPercent,
    batchEligiblePercent: raw.batchEligiblePercent,
  }
}

// The browser can send anything, so we check it. One bad line rejects the whole report.
export function cleanReportLines(raw: unknown): SavedLine[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_LINES) return null

  const lines = raw.map(cleanLine)
  return lines.every((line) => line !== null) ? lines : null
}
