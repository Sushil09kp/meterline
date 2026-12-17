import { MODELS } from '../shared/models'
import { topOptions } from '../shared/report'
import { analyzeSaved, prepareLine } from '../shared/summary'
import type { FormLine } from './form'

export function optimizeLine(line: FormLine) {
  return analyzeSaved(line)
}

export function optionsForLine(line: FormLine) {
  const { current, workload, minTier } = prepareLine(line)

  return topOptions(workload, current, MODELS, minTier)
}
