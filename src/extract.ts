import { MODELS } from '../shared/models'
import { newLine, type FormLine, type QualityRequirement, type TaskType } from './form'

// What we accept from the AI. Anything else is replaced with a safe value
// and reported in `notes`, so the user can see what was guessed.
export type ExtractedLine = Omit<FormLine, 'id'> & {
  notes: string[]
  // Fields the user should double check: guessed by the AI or replaced by us.
  inferredFields: string[]
}

const MAX_WORKLOADS = 10
const MAX_REQUESTS = 1_000_000_000
const MAX_TOKENS = 2_000_000

const TASKS: TaskType[] = [
  'chat',
  'classification',
  'summarization',
  'code-generation',
  'rag',
  'agentic',
]
const LABELS: Record<string, string> = {
  currentModelId: 'Model',
  requestsPerMonth: 'Requests per month',
  inputTokens: 'Input tokens',
  outputTokens: 'Output tokens',
  taskType: 'Task type',
  qualityRequirement: 'Quality need',
  repeatedPrefixPercent: 'Repeated prompt share',
  batchEligiblePercent: 'Batch share',
}
const QUALITIES: QualityRequirement[] = ['frontier', 'good-enough', 'cheapest']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Keeps a number inside min..max. Returns undefined if it is not a number.
function clampNumber(value: unknown, min: number, max: number) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined
  return Math.min(Math.max(value, min), max)
}

function cleanOne(raw: unknown): ExtractedLine | null {
  if (!isRecord(raw)) return null
  const fields = raw

  const defaults = newLine()
  const notes: string[] = []
  const flagged = new Set<string>()

  const model = MODELS.find((item) => item.id === fields.currentModelId)
  if (!model) {
    notes.push('We could not tell which model you use. Please choose it.')
    flagged.add('currentModelId')
  }

  function pickNumber(key: string, min: number, max: number, fallback: number, label: string) {
    const value = clampNumber(fields[key], min, max)
    if (value === undefined) {
      notes.push(`${label} was not clear, so we used ${fallback}. Please check it.`)
      flagged.add(key)
      return fallback
    }
    return Math.round(value)
  }

  const requestsPerMonth = pickNumber('requestsPerMonth', 0, MAX_REQUESTS, defaults.requestsPerMonth, 'Requests per month')
  const inputTokens = pickNumber('inputTokens', 0, MAX_TOKENS, defaults.inputTokens, 'Input tokens')
  const outputTokens = pickNumber('outputTokens', 0, MAX_TOKENS, defaults.outputTokens, 'Output tokens')
  const repeatedPrefixPercent = pickNumber('repeatedPrefixPercent', 0, 100, 0, 'Repeated prompt share')
  const batchEligiblePercent = pickNumber('batchEligiblePercent', 0, 100, 0, 'Batch share')

  const taskType = TASKS.find((task) => task === fields.taskType)
  const quality = QUALITIES.find((item) => item === fields.qualityRequirement)
  if (!taskType) {
    notes.push('Task type was not clear, so we chose Chat.')
    flagged.add('taskType')
  }
  if (!quality) {
    notes.push('Quality need was not clear, so we chose "Good enough".')
    flagged.add('qualityRequirement')
  }

  // Values the AI says it estimated, not read from the text.
  const estimated = Array.isArray(fields.inferred) ? fields.inferred : []
  for (const key of estimated) {
    if (typeof key === 'string' && key in LABELS && !flagged.has(key)) {
      notes.push(`${LABELS[key]} was estimated by the AI from your description. Please check it.`)
      flagged.add(key)
    }
  }

  return {
    currentModelId: model?.id ?? defaults.currentModelId,
    requestsPerMonth,
    inputTokens,
    outputTokens,
    taskType: taskType ?? 'chat',
    qualityRequirement: quality ?? 'good-enough',
    repeatedPrefixPercent,
    batchEligiblePercent,
    notes,
    inferredFields: [...flagged],
  }
}

// The AI answer is untrusted text, so we check every field before using it.
export function cleanExtraction(raw: unknown): ExtractedLine[] {
  if (!isRecord(raw) || !Array.isArray(raw.workloads)) return []

  return raw.workloads
    .slice(0, MAX_WORKLOADS)
    .map(cleanOne)
    .filter((line): line is ExtractedLine => line !== null)
}