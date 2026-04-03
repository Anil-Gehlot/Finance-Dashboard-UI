import { useFinance } from '../hooks/useFinance.js'
import { formatCurrency } from '../utils/formatCurrency.js'

function Card({ label, value, sublabel, accent }) {
  const accentStyles = {
    balance:
      'from-slate-800 to-slate-900 ring-white/10 shadow-slate-900/40',
    income:
      'from-emerald-600 to-teal-700 ring-emerald-400/20 shadow-emerald-900/30',
    expense: 'from-rose-600 to-orange-700 ring-rose-400/20 shadow-rose-900/30',
  }

  return (
    <article
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white shadow-xl ring-1 ${accentStyles[accent]}`}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      <p className="text-sm font-medium text-white/80">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
        {value}
      </p>
      {sublabel ? (
        <p className="mt-2 text-xs text-white/70">{sublabel}</p>
      ) : null}
    </article>
  )
}

export function SummaryCards() {
  const { totalsFiltered, filteredTransactions, transactions } = useFinance()
  const { balance, totalIncome, totalExpenses } = totalsFiltered
  const scope =
    filteredTransactions.length === transactions.length
      ? 'All activity'
      : 'Matches your filters'

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card
        label="Total balance"
        value={formatCurrency(balance)}
        sublabel={scope}
        accent="balance"
      />
      <Card
        label="Income"
        value={formatCurrency(totalIncome)}
        sublabel="Sum of income in view"
        accent="income"
      />
      <Card
        label="Expenses"
        value={formatCurrency(totalExpenses)}
        sublabel="Sum of expenses in view"
        accent="expense"
      />
    </div>
  )
}
