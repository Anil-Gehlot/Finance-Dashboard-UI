import { useState } from 'react'
import { useFinance } from '../hooks/useFinance.js'
import { formatCurrency } from '../utils/formatCurrency.js'
import { EmptyState } from './EmptyState.jsx'
import { TransactionModal } from './TransactionModal.jsx'

function TypeBadge({ type }) {
  const isIncome = type === 'income'
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        isIncome
          ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800'
          : 'bg-rose-50 text-rose-800 ring-1 ring-rose-100 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-800'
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
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useFinance()

  const [modal, setModal] = useState({ open: false, transaction: null })

  const hasRows = sortedFilteredTransactions.length > 0
  const isAdmin = role === 'admin'

  function handleSave(payload) {
    if (modal.transaction) {
      updateTransaction(modal.transaction.id, payload)
    } else {
      addTransaction(payload)
    }
  }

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
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Transactions
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search, filter, and sort your activity
          </p>
        </div>
        {isAdmin ? (
          <button
            type="button"
            onClick={() => setModal({ open: true, transaction: null })}
            className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 dark:bg-emerald-600 dark:shadow-emerald-900/20 dark:hover:bg-emerald-500"
          >
            + Add transaction
          </button>
        ) : (
          <span className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300">
            Viewer: read-only
          </span>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xl shadow-slate-200/50 dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-slate-950/50 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Search
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Description or category"
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none ring-emerald-500/0 transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Type
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Category
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
            >
              <option value="all">All categories</option>
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Sort by
            <div className="flex gap-2">
              <select
                value={sortField}
                onChange={(e) => setSort(e.target.value, sortDir)}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/80 px-2 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
                <option value="category">Category</option>
                <option value="type">Type</option>
              </select>
              <select
                value={sortDir}
                onChange={(e) => setSort(sortField, e.target.value)}
                className="w-24 shrink-0 rounded-xl border border-slate-200 bg-slate-50/80 px-2 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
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
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-700">
            <span className="text-xs text-slate-500 dark:text-slate-400">Filters active</span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
            >
              Clear all
            </button>
          </div>
        )}

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-100 dark:border-slate-700">
          {!hasRows ? (
            <EmptyState
              title="No transactions match"
              description="Adjust filters or search to see more results."
              action={
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  Reset filters
                </button>
              }
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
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
                    {isAdmin ? (
                      <th scope="col" className="px-4 py-3 text-right">
                        Actions
                      </th>
                    ) : null}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  {sortedFilteredTransactions.map((t) => (
                    <tr
                      key={t.id}
                      className="bg-white transition hover:bg-slate-50/80 dark:bg-slate-900 dark:hover:bg-slate-800/80"
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                        {t.date}
                      </td>
                      <td className="max-w-[200px] truncate px-4 py-3 text-slate-800 dark:text-slate-200">
                        {t.description || '—'}
                      </td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{t.category}</td>
                      <td className="px-4 py-3">
                        <TypeBadge type={t.type} />
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-mono font-semibold ${
                          t.type === 'income'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {t.type === 'income' ? '+' : '−'}
                        {formatCurrency(t.amount)}
                      </td>
                      {isAdmin ? (
                        <td className="whitespace-nowrap px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setModal({ open: true, transaction: t })}
                            className="text-sm font-semibold text-emerald-700 underline-offset-2 hover:underline dark:text-emerald-400"
                          >
                            Edit
                          </button>
                        </td>
                      ) : null}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {modal.open ? (
        <TransactionModal
          transaction={modal.transaction}
          onClose={() => setModal({ open: false, transaction: null })}
          onSave={handleSave}
          onDelete={deleteTransaction}
        />
      ) : null}
    </section>
  )
}
