/**
 * Pure helpers for filtering, sorting, and aggregates. Used by FinanceContext.
 */

export function filterByQuery(transactions, q) {
  const query = (q ?? '').trim().toLowerCase()
  if (!query) return transactions
  return transactions.filter((t) => {
    const desc = (t.description ?? '').toLowerCase()
    const cat = (t.category ?? '').toLowerCase()
    return desc.includes(query) || cat.includes(query)
  })
}

export function filterByType(transactions, typeFilter) {
  if (typeFilter === 'all') return transactions
  return transactions.filter((t) => t.type === typeFilter)
}

export function filterByCategory(transactions, categoryFilter) {
  if (categoryFilter === 'all') return transactions
  return transactions.filter((t) => t.category === categoryFilter)
}

export function filterByDateRange(transactions, dateFrom, dateTo) {
  return transactions.filter((t) => {
    if (dateFrom && t.date < dateFrom) return false
    if (dateTo && t.date > dateTo) return false
    return true
  })
}

export function applyFilters(transactions, filters) {
  const {
    typeFilter = 'all',
    categoryFilter = 'all',
    dateFrom = null,
    dateTo = null,
    searchQuery = '',
  } = filters
  let list = transactions
  list = filterByType(list, typeFilter)
  list = filterByCategory(list, categoryFilter)
  list = filterByDateRange(list, dateFrom, dateTo)
  list = filterByQuery(list, searchQuery)
  return list
}

export function sortTransactions(list, sortField, sortDir) {
  const mul = sortDir === 'asc' ? 1 : -1
  return [...list].sort((a, b) => {
    let cmp = 0
    if (sortField === 'date') {
      cmp = a.date.localeCompare(b.date)
    } else if (sortField === 'amount') {
      cmp = a.amount - b.amount
    } else if (sortField === 'category') {
      cmp = a.category.localeCompare(b.category)
    } else if (sortField === 'type') {
      cmp = a.type.localeCompare(b.type)
    } else {
      cmp = a.date.localeCompare(b.date)
    }
    if (cmp === 0) cmp = a.id.localeCompare(b.id)
    return cmp * mul
  })
}

export function computeTotals(transactions) {
  let totalIncome = 0
  let totalExpenses = 0
  for (const t of transactions) {
    if (t.type === 'income') totalIncome += t.amount
    else totalExpenses += t.amount
  }
  return {
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
  }
}

/** Cumulative balance after each transaction, ordered by date then id */
export function computeBalanceSeries(transactions) {
  const sorted = [...transactions].sort((a, b) => {
    const d = a.date.localeCompare(b.date)
    if (d !== 0) return d
    return a.id.localeCompare(b.id)
  })
  let running = 0
  return sorted.map((t) => {
    running += t.type === 'income' ? t.amount : -t.amount
    return { date: t.date, balance: running, id: t.id }
  })
}

/** Expense totals by category (for categorical charts) */
export function computeExpenseByCategory(transactions) {
  const map = new Map()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    map.set(t.category, (map.get(t.category) || 0) + t.amount)
  }
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

export function uniqueCategories(transactions) {
  const s = new Set(transactions.map((t) => t.category))
  return Array.from(s).sort((a, b) => a.localeCompare(b))
}
