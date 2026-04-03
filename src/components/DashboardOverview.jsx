import { BalanceTrendChart } from './charts/BalanceTrendChart.jsx'
import { SpendingByCategoryChart } from './charts/SpendingByCategoryChart.jsx'
import { SummaryCards } from './SummaryCards.jsx'

export function DashboardOverview() {
  return (
    <section
      id="overview"
      className="scroll-mt-24 space-y-8"
      aria-labelledby="overview-heading"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="overview-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Balances and trends based on your current filters
          </p>
        </div>
      </div>

      <SummaryCards />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/50 dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-slate-950/50">
          <div className="mb-4 flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Balance trend
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Cumulative balance after each transaction in view
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800">
              Time series
            </span>
          </div>
          <BalanceTrendChart />
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/50 dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-slate-950/50">
          <div className="mb-4 flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Spending by category
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Expense totals grouped by category
              </p>
            </div>
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-800 ring-1 ring-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300 dark:ring-indigo-800">
              Categorical
            </span>
          </div>
          <SpendingByCategoryChart />
        </div>
      </div>
    </section>
  )
}
