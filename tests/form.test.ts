import { describe, expect, it } from 'vitest'
import { isUntouched, newLine } from '../src/form'

describe('starter workload', () => {
  it('recognizes a fresh starter line as untouched', () => {
    const line = newLine(true)

    expect(isUntouched(line)).toBe(true)
  })

  it('does not treat a manually added line as a starter', () => {
    const line = newLine()

    expect(isUntouched(line)).toBe(false)
  })

  it('recognizes an edited starter line as changed', () => {
    const line = newLine(true)
    line.requestsPerMonth = 20000

    expect(isUntouched(line)).toBe(false)
  })
})