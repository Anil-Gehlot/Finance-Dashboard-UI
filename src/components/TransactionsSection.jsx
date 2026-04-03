import { useFinance } from '../hooks/useFinance.js'
import { formatCurrency } from '../utils/formatCurrency.js'
import { EmptyState } from './EmptyState.jsx'

function TypeBadge({ type }) {
  const isIncome = type === 'income'
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        isIncome
          ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100'
          : 'bg-rose-50 text-rose-800 ring-1 ring-rose-100'
      }`}
    >
      {isIncome ? 'Income' : 'Expense'}
    </span>
  )
}

export function TransactionsSection() {
  const {
    role,
    sortedFilteredTransactions,
    typeFilter,
    categoryFilter,
    searchQuery,
    sortField,
    sortDir,
    categoryOptions,
    setTypeFilter,
    setCategoryFilter,
    setSearchQuery,
    setSort,
    resetFilters,
  } = useFinance()

  const hasRows = sortedFilteredTransactions.length > 0

  return (
    <section
      id="transactions"
      className="scroll-mt-24"
      aria-labelledby="transactions-heading"
    >
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="transactions-heading"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            Transactions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Search, filter, and sort your activity
          </p>
        </div>
        {role === 'admin' ? (
          <button
            type="button"
            disabled
            title="Add / edit flow ships in the next step"
            className="inline-flex cursor-not-allowed items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white opacity-60 shadow-lg shadow-slate-900/20"
          >
            + Add transaction
          </button>
        ) : (
          <span className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
            Viewer: read-only
          </span>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xl shadow-slate-200/50 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
            Search
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Description or category"
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none ring-emerald-500/0 transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
            Type
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
            Category
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="all">All categories</option>
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
            Sort by
            <div className="flex gap-2">
              <select
                value={sortField}
                onChange={(e) => setSort(e.target.value, sortDir)}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/80 px-2 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
                <option value="category">Category</option>
                <option value="type">Type</option>
              </select>
              <select
                value={sortDir}
                onChange={(e) => setSort(sortField, e.target.value)}
                className="w-24 shrink-0 rounded-xl border border-slate-200 bg-slate-50/80 px-2 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="desc">Desc</option>
                <option value="asc">Asc</option>
              </select>
            </div>
          </label>
        </div>

        {(typeFilter !== 'all' ||
          categoryFilter !== 'all' ||
          searchQuery.trim()) && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="text-xs text-slate-500">Filters active</span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-emerald-700 underline-offset-2 hover:underline"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-100">
          {!hasRows ? (
            <EmptyState
              title="No transactions match"
              description="Adjust filters or search to see more results."
              action={
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  Reset filters
                </button>
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th scope="col" className="px-4 py-3">
                      Date
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Description
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Category
                    </th>
                    <th scope="col" className="px-4 py-3">
                      Type
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sortedFilteredTransactions.map((t) => (
                    <tr
                      key={t.id}
                      className="bg-white transition hover:bg-slate-50/80"
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-700">
                        {t.date}
                      </td>
                      <td className="max-w-[200px] truncate px-4 py-3 text-slate-800">
                        {t.description || '—'}
                      </td>
                      <td className="px-4 py-3 text-slate-700">{t.category}</td>
                      <td className="px-4 py-3">
                        <TypeBadge type={t.type} />
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-mono font-semibold ${
                          t.type === 'income' ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {t.type === 'income' ? '+' : '−'}
                        {formatCurrency(t.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
