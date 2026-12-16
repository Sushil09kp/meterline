import { useEffect, useState } from 'react'
import { newLine, type FormLine } from './form'

const STORAGE_KEY = 'workload-lines'

function isValidLine(line: unknown): line is FormLine {
  if (typeof line !== 'object' || line === null) {
    return false
  }

  const item = line as Record<string, unknown>

  return (
    (!('isStarter' in item) || typeof item.isStarter === 'boolean') &&
    typeof item.id === 'string' &&
    typeof item.currentModelId === 'string' &&
    typeof item.requestsPerMonth === 'number' &&
    Number.isFinite(item.requestsPerMonth) &&
    item.requestsPerMonth >= 0 &&
    typeof item.inputTokens === 'number' &&
    Number.isFinite(item.inputTokens) &&
    item.inputTokens >= 0 &&
    typeof item.outputTokens === 'number' &&
    Number.isFinite(item.outputTokens) &&
    item.outputTokens >= 0 &&
    ['chat', 'classification', 'summarization', 'code-generation', 'rag', 'agentic'].includes(
      item.taskType as string
    ) &&
    ['frontier', 'good-enough', 'cheapest'].includes(
      item.qualityRequirement as string
    ) &&
    typeof item.repeatedPrefixPercent === 'number' &&
    Number.isFinite(item.repeatedPrefixPercent) &&
    item.repeatedPrefixPercent >= 0 &&
    item.repeatedPrefixPercent <= 100 &&
    typeof item.batchEligiblePercent === 'number' &&
    Number.isFinite(item.batchEligiblePercent) &&
    item.batchEligiblePercent >= 0 &&
    item.batchEligiblePercent <= 100
  )
}

function loadLines(): FormLine[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (saved) {
      const parsed: unknown = JSON.parse(saved)

      if (
        Array.isArray(parsed) &&
        parsed.length > 0 &&
        parsed.every(isValidLine)
      ) {
        return parsed
      }
    }
  } catch {
    // Invalid or unavailable saved data.
  }

  return [newLine(true)]
}

export function useSavedLines() {
  const [lines, setLines] = useState<FormLine[]>(loadLines)

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(lines)
      )
    } catch {
      // The form still works if storage is unavailable.
    }
  }, [lines])

  return [lines, setLines] as const
}