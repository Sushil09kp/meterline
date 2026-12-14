import { newLine, type FormLine } from './form'
import { LineFields } from './components/LineFields'
import { useSavedLines } from './useSavedLines'
import { optimizeLine } from './optimizer'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

function App() {
  const [lines, setLines] = useSavedLines()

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

            <p className="mt-3 text-sm text-stone-500">
              Includes Meterline's discount, assumed to be a flat 20% off.
            </p>
          </div>
        </section>

        <section className="mb-8 space-y-4">
          <h2 className="text-xl font-bold">
            Optimization Recommendations
          </h2>

          {results.map(({ line, result }, index) => (
            <div
              key={line.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="font-semibold">
                Workload {index + 1}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Recommended Model
              </p>

              <p className="font-semibold text-blue-700">
                {result.recommended.name}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-slate-500">Current cost</p>
                  <p className="font-semibold">
                    {currency.format(result.currentCost)}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Optimized cost</p>
                  <p className="font-semibold">
                    {currency.format(result.finalCost)}
                  </p>
                </div>
              </div>
              <div className="mt-5 border-t border-slate-200 pt-4">
                <h4 className="mb-3 font-semibold">
                  Savings Breakdown
                </h4>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Model selection</span>
                    <span>{currency.format(result.downgradeSaving)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Smart routing</span>
                    <span>{currency.format(result.routingSaving)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Caching</span>
                    <span>{currency.format(result.cachingSaving)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Batch processing</span>
                    <span>{currency.format(result.batchSaving)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Meterline discount (20%)</span>
                    <span>{currency.format(result.committedSaving)}</span>
                  </div>

                  <div className="flex justify-between border-t border-slate-200 pt-3 font-bold">
                    <span>Total monthly savings</span>
                    <span className="text-green-600">
                      {currency.format(result.currentCost - result.finalCost)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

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