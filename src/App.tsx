import { newLine, type FormLine } from './form'
import { LineFields } from './components/LineFields'
import { useSavedLines } from './useSavedLines'

function App() {
  const [lines, setLines] = useSavedLines()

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
      <div className="mx-auto max-w-4xl">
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

        <section className="space-y-5">
          {lines.map((line, index) => (
            <div
              key={line.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">
                  Workload {index + 1}
                </h2>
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
      </div>
    </main>
  )
}

export default App