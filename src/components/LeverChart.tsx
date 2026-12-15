type Lever = {
  label: string
  value: number
}

type Props = {
  levers: Lever[]
  formatMoney: (value: number) => string
}

export function LeverChart({ levers, formatMoney }: Props) {
  const biggest = Math.max(...levers.map((lever) => lever.value), 0)

  return (
    <section className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-bold">Where the savings come from</h2>
      <p className="mt-1 text-sm text-slate-500">
        Monthly savings from each lever, applied in this order.
      </p>

      <ul className="mt-4 space-y-3">
        {levers.map((lever) => {
          const width = biggest > 0 ? (lever.value / biggest) * 100 : 0

          return (
            <li key={lever.label} className="text-sm">
              <div className="flex justify-between">
                <span>{lever.label}</span>
                <span className="font-mono">{formatMoney(lever.value)}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-slate-100" aria-hidden="true">
                <div
                  className="h-2 rounded-full bg-blue-600"
                  style={{ width: `${width}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}