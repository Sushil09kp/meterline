import {
  BOOK_CALL_ABOVE,
  EFFICIENT_BELOW,
  type SavingsStatus,
} from '../../shared/report'

type Props = {
  status: SavingsStatus
  monthlySavings: number
  formatMoney: (value: number) => string
}

export function SavingsMessage({
  status,
  monthlySavings,
  formatMoney,
}: Props) {
  if (status === 'book-call') {
    return (
      <section className="mb-8 rounded-xl border border-blue-200 bg-blue-50 p-6">
        <h2 className="text-xl font-bold">
          There is real money here: {formatMoney(monthlySavings)} a month
        </h2>
        <p className="mt-2 text-slate-700">
          Savings above {formatMoney(BOOK_CALL_ABOVE)} a month are worth a closer
          look. Meterline can review your setup and help you capture more of it.
        </p>
        <a
          href="#book-call"
          className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Book an infrastructure review call
        </a>
      </section>
    )
  }

  if (status === 'efficient') {
    return (
      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-xl font-bold">Your setup is already efficient</h2>
        <p className="mt-2 text-slate-700">
          We found about {formatMoney(monthlySavings)} a month. Below{' '}
          {formatMoney(EFFICIENT_BELOW)} a month, we would rather say so than
          invent savings.
        </p>
      </section>
    )
  }

  return null
}