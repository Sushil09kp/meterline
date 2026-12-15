import type { FormLine } from '../form'
import { MODELS } from '../../shared/models'
import {
  TASK_OPTIONS,
  QUALITY_OPTIONS,
} from '../form'
import { NumberField } from './NumberField'

type LineFieldsProps = {
  line: FormLine
  onChange: (updatedLine: FormLine) => void
  onRemove: () => void
  canRemove: boolean
}

export function LineFields({
  line,
  onChange,
  onRemove,
  canRemove,
}: LineFieldsProps) {
  const update = (changes: Partial<FormLine>) => {
    onChange({ ...line, ...changes })
  }

  const selectClass =
    'mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

  return (
    <fieldset className="space-y-5">
      <legend className="mb-4 text-lg font-semibold text-slate-800">
        Configure workload inputs
      </legend>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium text-slate-700">
          Current model
          <select
            className={selectClass}
            value={line.currentModelId}
            onChange={(event) =>
              update({ currentModelId: event.target.value })
            }
          >
            {MODELS.map((model) => (
              <option key={model.id} value={model.id}>
                {model.provider} — {model.name}
              </option>
            ))}
          </select>
        </label>

        <NumberField
          label="Requests per month"
          value={line.requestsPerMonth}
          min={1}
          onChange={(value) =>
            update({ requestsPerMonth: value })
          }
        />

        <NumberField
          label="Input tokens per request"
          value={line.inputTokens}
          onChange={(value) => update({ inputTokens: value })}
        />

        <NumberField
          label="Output tokens per request"
          value={line.outputTokens}
          onChange={(value) => update({ outputTokens: value })}
        />

        <label className="block text-sm font-medium text-slate-700">
          Task type
          <select
            className={selectClass}
            value={line.taskType}
            onChange={(event) =>
              update({
                taskType: event.target.value as FormLine['taskType'],
              })
            }
          >
            {TASK_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Quality required
          <select
            className={selectClass}
            value={line.qualityRequirement}
            onChange={(event) =>
              update({
                qualityRequirement: event.target.value as FormLine['qualityRequirement'],
              })
            }
          >
            {QUALITY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <NumberField
          label="Repeated prompt prefix (% of input)"
          value={line.repeatedPrefixPercent}
          min={0}
          max={100}
          onChange={(value) =>
            update({ repeatedPrefixPercent: value })
          }
        />

        <NumberField
          label="Can wait 24 hours (% of requests)"
          value={line.batchEligiblePercent}
          min={0}
          max={100}
          onChange={(value) =>
            update({ batchEligiblePercent: value })
          }
        />
      </div>

      {canRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Remove workload
        </button>
      )}
    </fieldset>
  )
}