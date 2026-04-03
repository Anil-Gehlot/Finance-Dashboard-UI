import { computeExpenseByCategory } from './financeDerived.js'

export function monthKeyFromDate(date) {
  const y = date.getFullYear()
  const m = date.getMonth() + 1
  return `${y}-${String(m).padStart(2, '0')}`
}

function sumExpensesInMonth(transactions, monthKey) {
  return transactions
    .filter((t) => t.type === 'expense' && t.date.slice(0, 7) === monthKey)
    .reduce((s, t) => s + t.amount, 0)
}

/** Compare current calendar month expenses vs previous month (uses full transaction list). */
export function getMonthlyExpenseComparison(transactions, refDate = new Date()) {
  const curKey = monthKeyFromDate(refDate)
  const prev = new Date(refDate.getFullYear(), refDate.getMonth() - 1, 1)
  const prevKey = monthKeyFromDate(prev)
  const currentMonth = sumExpensesInMonth(transactions, curKey)
  const previousMonth = sumExpensesInMonth(transactions, prevKey)
  const percentChange =
    previousMonth === 0 ? null : ((currentMonth - previousMonth) / previousMonth) * 100
  return { currentMonth, previousMonth, percentChange, curKey, prevKey }
}

export function getLargestExpenseThisMonth(transactions, refDate = new Date()) {
  const key = monthKeyFromDate(refDate)
  const expenses = transactions.filter(
    (t) => t.type === 'expense' && t.date.slice(0, 7) === key,
  )
  if (!expenses.length) return null
  return expenses.reduce((a, b) => (a.amount >= b.amount ? a : b))
}

/** Share of top category vs total expenses (all-time). */
export function getTopCategoryShare(transactions) {
  const byCat = computeExpenseByCategory(transactions)
  if (!byCat.length) return null
  const total = byCat.reduce((s, x) => s + x.value, 0)
  if (total <= 0) return null
  const top = byCat[0]
  return {
    name: top.name,
    amount: top.value,
    percentOfExpenses: (top.value / total) * 100,
    totalExpenses: total,
  }
}
