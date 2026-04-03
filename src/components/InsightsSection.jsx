import { useMemo } from 'react'
import { useFinance } from '../hooks/useFinance.js'
import { formatCurrency } from '../utils/formatCurrency.js'
import {
  getLargestExpenseThisMonth,
  getMonthlyExpenseComparison,
  getTopCategoryShare,
} from '../utils/insights.js'

function InsightCard({ title, value, hint, tone = 'slate' }) {
  const tones = {
    slate:
      'from-white to-slate-50 ring-slate-200/80 dark:from-slate-900 dark:to-slate-800 dark:ring-slate-700',
    emerald:
      'from-emerald-50/80 to-white ring-emerald-100 dark:from-emerald-950/40 dark:to-slate-900 dark:ring-emerald-900/50',
    amber:
      'from-amber-50/80 to-white ring-amber-100 dark:from-amber-950/30 dark:to-slate-900 dark:ring-amber-900/40',
    indigo:
      'from-indigo-50/80 to-white ring-indigo-100 dark:from-indigo-950/40 dark:to-slate-900 dark:ring-indigo-900/50',
  }
  return (
    <article
      className={`rounded-2xl bg-gradient-to-br p-5 shadow-lg ring-1 ${tones[tone]}`}
    >
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {title}
      </h3>
      <p className="mt-3 font-mono text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-2xl">
        {value}
      </p>
      {hint ? (
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{hint}</p>
      ) : null}
    </article>
  )
}

export function InsightsSection() {
  const { transactions } = useFinance()
  const refDate = useMemo(() => new Date(), [])

  const monthly = useMemo(
    () => getMonthlyExpenseComparison(transactions, refDate),
    [transactions, refDate],
  )

  const topShare = useMemo(
    () => getTopCategoryShare(transactions),
    [transactions],
  )

  const largest = useMemo(
    () => getLargestExpenseThisMonth(transactions, refDate),
    [transactions, refDate],
  )

  const monthlyValue =
    monthly.percentChange === null
      ? formatCurrency(monthly.currentMonth)
      : `${monthly.percentChange > 0 ? '+' : ''}${monthly.percentChange.toFixed(1)}%`

  const monthlyHint =
    monthly.percentChange === null
      ? `This month’s expenses: ${formatCurrency(monthly.currentMonth)}. Previous month: ${formatCurrency(monthly.previousMonth)}. Add history to unlock % change.`
      : `This month: ${formatCurrency(monthly.currentMonth)} · Previous: ${formatCurrency(monthly.previousMonth)} · ${monthly.percentChange > 0 ? 'Higher' : monthly.percentChange < 0 ? 'Lower' : 'Same'} spend vs last month.`

  return (
    <section
      id="insights"
      className="scroll-mt-24"
      aria-labelledby="insights-heading"
    >
      <div className="mb-6">
        <h2
          id="insights-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
        >
          Insights
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Quick observations from your full dataset (not filter-scoped)
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <InsightCard
          tone="emerald"
          title="Highest spending category"
          value={topShare ? topShare.name : '—'}
          hint={
            topShare
              ? `${formatCurrency(topShare.amount)} · ${topShare.percentOfExpenses.toFixed(0)}% of all expenses`
              : 'Add expenses to see category mix.'
          }
        />
        <InsightCard
          tone="amber"
          title="Monthly expense comparison"
          value={monthlyValue}
          hint={monthlyHint}
        />
        <InsightCard
          tone="indigo"
          title="Largest expense this month"
          value={largest ? formatCurrency(largest.amount) : '—'}
          hint={
            largest
              ? `${largest.category} · ${largest.description || 'No description'}`
              : 'No expenses recorded in the current calendar month yet.'
          }
        />
      </div>
    </section>
  )
}
