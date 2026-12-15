import { explainChoice, type LineResult } from '../../shared/report'
import { MODELS } from '../../shared/models'
import type { FormLine } from '../form'
import { optionsForLine } from '../optimizer'

type Props = {
  index: number
  line: FormLine
  result: LineResult
  formatMoney: (value: number) => string
}

const TIER_NAMES = {
  1: 'Small',
  2: 'Mid-range',
  3: 'Frontier',
} as const

export function WorkloadReport({
  index,
  line,
  result,
  formatMoney,
}: Props) {
  const current = MODELS.find(
    (model) => model.id === line.currentModelId
  )

  const options = optionsForLine(line)
  const saving = result.currentCost - result.finalCost

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="font-semibold">Workload {index + 1}</h3>

      {current && (
        <p className="mt-2 text-slate-700">
          {explainChoice(current, result)}
        </p>
      )}

      <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <div>
          <p className="text-slate-500">Current cost</p>
          <p className="font-semibold">
            {formatMoney(result.currentCost)}
          </p>
        </div>

        <div>
          <p className="text-slate-500">Optimized cost</p>
          <p className="font-semibold">
            {formatMoney(result.finalCost)}
          </p>
        </div>

        <div>
          <p className="text-slate-500">You save</p>
          <p className="font-semibold text-green-600">
            {formatMoney(saving)}
          </p>
        </div>
      </div>

      <h4 className="mt-5 font-semibold">Top options at list price</h4>

      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500">
            <tr>
              <th className="py-2 pr-3 font-medium">Model</th>
              <th className="py-2 pr-3 font-medium">Tier</th>
              <th className="py-2 pr-3 font-medium">Per month</th>
              <th className="py-2 font-medium">Trade-off</th>
            </tr>
          </thead>

          <tbody>
            {options.map((option) => (
              <tr
                key={option.model.name}
                className="border-t border-slate-200 align-top"
              >
                <td className="py-2 pr-3 font-medium">
                  {option.model.name}
                </td>
                <td className="py-2 pr-3">
                  {TIER_NAMES[option.model.tier]}
                </td>
                <td className="py-2 pr-3 font-mono">
                  {formatMoney(option.monthlyCost)}
                </td>
                <td className="py-2">{option.tradeOff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 font-semibold">Savings breakdown</h4>

      <dl className="mt-2 space-y-2 text-sm">
        <Row label="Model switch" value={formatMoney(result.downgradeSaving)} />
        <Row label="Smart routing" value={formatMoney(result.routingSaving)} />
        <Row label="Caching" value={formatMoney(result.cachingSaving)} />
        <Row label="Batch processing" value={formatMoney(result.batchSaving)} />
        <Row
          label="Meterline discount (20%)"
          value={formatMoney(result.committedSaving)}
        />
      </dl>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt>{label}</dt>
      <dd className="font-mono">{value}</dd>
    </div>
  )
}