import { useEffect, useId, useState } from 'react'
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from '../data/mockTransactions.js'

function categoriesForType(type) {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

function deriveForm(transaction) {
  if (transaction) {
    const list = categoriesForType(transaction.type)
    const category = list.includes(transaction.category)
      ? transaction.category
      : list[0]
    return {
      date: transaction.date,
      amount: String(transaction.amount),
      type: transaction.type,
      category,
      description: transaction.description ?? '',
    }
  }
  return {
    date: new Date().toISOString().slice(0, 10),
    amount: '',
    type: 'expense',
    category: EXPENSE_CATEGORIES[0],
    description: '',
  }
}

export function TransactionModal({ transaction, onClose, onSave, onDelete }) {
  const titleId = useId()
  const errId = useId()
  const isEdit = Boolean(transaction)

  const [form, setForm] = useState(() => deriveForm(transaction))
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const cats = categoriesForType(form.type)

  function handleTypeChange(e) {
    const nextType = e.target.value
    setForm((f) => {
      const list = categoriesForType(nextType)
      const nextCat = list.includes(f.category) ? f.category : list[0]
      return { ...f, type: nextType, category: nextCat }
    })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const amount = Number.parseFloat(form.amount)
    if (Number.isNaN(amount) || amount <= 0) {
      setError('Enter a valid amount greater than zero.')
      return
    }
    if (!form.date) {
      setError('Choose a date.')
      return
    }
    onSave({
      date: form.date,
      amount,
      type: form.type,
      category: form.category.trim(),
      description: form.description.trim(),
    })
    onClose()
  }

  function handleDelete() {
    if (!transaction) return
    if (
      window.confirm(
        'Delete this transaction? This cannot be undone in the demo.',
      )
    ) {
      onDelete(transaction.id)
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-4 backdrop-blur-sm dark:bg-black/60 sm:items-center"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={error ? errId : undefined}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-600 dark:bg-slate-900"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-lg font-bold text-slate-900 dark:text-white">
            {isEdit ? 'Edit transaction' : 'Add transaction'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Close"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Date
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Amount (INR)
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0.01"
              required
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              placeholder="0.00"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Type
            <select
              value={form.type}
              onChange={handleTypeChange}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Category
            <select
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value }))
              }
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
            >
              {cats.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
            Description
            <input
              type="text"
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              placeholder="Optional note"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500 dark:focus:bg-slate-800"
            />
          </label>

          {error ? (
            <p id={errId} className="text-sm font-medium text-rose-600 dark:text-rose-400" role="alert">
              {error}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-between">
            {isEdit ? (
              <button
                type="button"
                onClick={handleDelete}
                className="order-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-800 transition hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950 sm:order-1"
              >
                Delete
              </button>
            ) : (
              <span className="hidden sm:block sm:flex-1" />
            )}
            <div className="flex gap-2 sm:order-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-slate-800 dark:bg-emerald-600 dark:shadow-emerald-900/20 dark:hover:bg-emerald-500"
              >
                {isEdit ? 'Save changes' : 'Add transaction'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
