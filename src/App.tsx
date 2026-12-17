import { useState } from 'react'
import { newLine, isUntouched, type FormLine } from './form'
import { AIInput } from './components/AIInput'
import { LineFields } from './components/LineFields'
import { useSavedLines } from './useSavedLines'
import { optimizeLine } from './optimizer'
import { savingsStatus } from '../shared/report'
import { LeverChart } from './components/LeverChart'
import { SavingsMessage } from './components/SavingsMessage'
import { WorkloadReport } from './components/WorkloadReport'
import { ReviewNotes } from './components/ReviewNotes'
import { SaveReport } from './components/SaveReport'
import type { ExtractedLine } from './extract'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

function App() {
  const [lines, setLines] = useSavedLines()
  const [reviewNotes, setReviewNotes] = useState<string[]>([])
  const handleExtract = (extracted: ExtractedLine[]) => {
  const newLines: FormLine[] = extracted.map((item) => ({
    id: crypto.randomUUID(),
    currentModelId: item.currentModelId,
    requestsPerMonth: item.requestsPerMonth,
    inputTokens: item.inputTokens,
    outputTokens: item.outputTokens,
    taskType: item.taskType,
    qualityRequirement: item.qualityRequirement,
    repeatedPrefixPercent: item.repeatedPrefixPercent,
    batchEligiblePercent: item.batchEligiblePercent,
  }))

  setLines((previous) => [
    ...previous.filter((line) => !isUntouched(line)),
    ...newLines,
  ])

  setReviewNotes(extracted.flatMap((item) => item.notes))
}

  const results = lines.map((line) => ({
    line,
    result: optimizeLine(line),
  }))

  const currentMonthlyCost = results.reduce(
    (total, item) => total + item.result.currentCost,
    0
  )

  const optimizedMonthlyCost = results.reduce(
    (total, item) => total + item.result.finalCost,
    0
  )

  const monthlySavings =
    currentMonthlyCost - optimizedMonthlyCost

  const yearlySavings = monthlySavings * 12
  const formatMoney = (value: number) => currency.format(value)

  const sumOf = (pick: (result: (typeof results)[number]['result']) => number) =>
    results.reduce((total, item) => total + pick(item.result), 0)

  const levers = [
    { label: 'Model switch', value: sumOf((r) => r.downgradeSaving) },
    { label: 'Smart routing', value: sumOf((r) => r.routingSaving) },
    { label: 'Caching', value: sumOf((r) => r.cachingSaving) },
    { label: 'Batch processing', value: sumOf((r) => r.batchSaving) },
    { label: 'Committed-use discount', value: sumOf((r) => r.committedSaving) },
  ]

  const addWorkload = () => {
    setLines((previous) => [...previous, newLine()])
  }

  const updateWorkload = (updatedLine: FormLine) => {
    setLines((previous) =>
      previous.map((line) =>
        line.id === updatedLine.id ? updatedLine : line
      )
    )
  }

  const removeWorkload = (id: string) => {
    setLines((previous) =>
      previous.filter((line) => line.id !== id)
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Meterline
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            LLM Cost Optimizer
          </h1>

          <p className="mt-2 text-slate-600">
            Add your AI workloads to understand and optimize your
            monthly API costs.
          </p>
        </header>

        <AIInput onExtract={handleExtract} />
        <ReviewNotes
          notes={reviewNotes}
          onDismiss={() => setReviewNotes([])}
        />

        <section className="mb-8">
          <h2 className="mb-4 text-xl font-bold">
            Cost Overview
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">
                Current Monthly Cost
              </p>
              <p className="mt-2 text-2xl font-bold">
                {currency.format(currentMonthlyCost)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">
                Optimized Monthly Cost
              </p>
              <p className="mt-2 text-2xl font-bold">
                {currency.format(optimizedMonthlyCost)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">
                Estimated Monthly Savings
              </p>
              <p className="mt-2 text-2xl font-bold text-green-600">
                {currency.format(monthlySavings)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">
                Estimated Yearly Savings
              </p>
              <p className="mt-2 text-2xl font-bold text-green-600">
                {currency.format(yearlySavings)}
              </p>
            </div>

          </div>

          <p className="mt-3 text-sm text-slate-500">
            Savings are estimated from eligible model switching, prompt caching and batch processing. No unverified contract discount is included.
          </p>
        </section>

        <SavingsMessage
          status={savingsStatus(monthlySavings)}
          monthlySavings={monthlySavings}
          formatMoney={formatMoney}
        />

        <LeverChart levers={levers} formatMoney={formatMoney} />

        <section className="mb-8 space-y-4">
          <h2 className="text-xl font-bold">Recommendations</h2>

          {results.map(({ line, result }, index) => (
            <WorkloadReport
              key={line.id}
              index={index}
              line={line}
              result={result}
              formatMoney={formatMoney}
            />
          ))}
        </section>

        <SaveReport lines={lines} />

        <section className="space-y-5">
          <h2 className="text-xl font-bold">
            Your Workloads
          </h2>

          {lines.map((line, index) => (
            <div
              key={line.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4">
                <h3 className="text-lg font-semibold">
                  Workload {index + 1}
                </h3>
              </div>

              <LineFields
                line={line}
                onChange={updateWorkload}
                onRemove={() => removeWorkload(line.id)}
                canRemove={lines.length > 1}
              />
            </div>
          ))}
        </section>

        <button
          type="button"
          onClick={addWorkload}
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          + Add another workload
        </button>

        <p className="mt-5 text-sm text-slate-500">
          Your workload details are saved in this browser.
        </p>

        <p className="mt-2 text-xs text-slate-400">
          All costs and savings are estimates based on the configured
          model prices and optimization assumptions.
        </p>
      </div>
    </main>
  )
}

export default App