import { MODELS } from '../shared/models'

export type TaskType =
  | 'chat'
  | 'classification'
  | 'summarization'
  | 'code-generation'
  | 'rag'
  | 'agentic'

export type QualityRequirement =
  | 'frontier'
  | 'good-enough'
  | 'cheapest'

export type FormLine = {
  id: string
  isStarter?: boolean
  currentModelId: string
  requestsPerMonth: number
  inputTokens: number
  outputTokens: number
  taskType: TaskType
  qualityRequirement: QualityRequirement
  repeatedPrefixPercent: number
  batchEligiblePercent: number
}

export const TASK_OPTIONS = [
  { value: 'chat', label: 'Chat' },
  { value: 'classification', label: 'Classification / Extraction' },
  { value: 'summarization', label: 'Summarization' },
  { value: 'code-generation', label: 'Code Generation' },
  { value: 'rag', label: 'RAG / Q&A' },
  { value: 'agentic', label: 'Agentic / Multi-step' },
] as const

export const QUALITY_OPTIONS = [
  { value: 'frontier', label: 'Must stay frontier' },
  { value: 'good-enough', label: 'Good enough is fine' },
  { value: 'cheapest', label: 'Cheapest that works' },
] as const

export function newLine(isStarter = false): FormLine {
  return {
    id: crypto.randomUUID(),
    isStarter,
    currentModelId: MODELS[0]?.id ?? '',
    requestsPerMonth: 10000,
    inputTokens: 1000,
    outputTokens: 500,
    taskType: 'chat',
    qualityRequirement: 'good-enough',
    repeatedPrefixPercent: 0,
    batchEligiblePercent: 0,
  }
}

// Only the original, unchanged starter line can be replaced.
export function isUntouched(line: FormLine): boolean {
  if (line.isStarter !== true) return false

  const fresh = newLine(true)
  const keys = Object.keys(fresh).filter(
    (key) => key !== 'id' && key !== 'isStarter'
  ) as (keyof FormLine)[]

  return keys.every((key) => line[key] === fresh[key])
}