import type { ChangeEvent } from 'react'

type NumberFieldProps = {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
}

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
}: NumberFieldProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.currentTarget.valueAsNumber

    if (Number.isNaN(nextValue)) {
      onChange(0)
      return
    }

    const boundedValue = Math.max(
      min,
      max === undefined ? nextValue : Math.min(nextValue, max)
    )

    onChange(boundedValue)
  }

  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}

      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={handleChange}
        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  )
}