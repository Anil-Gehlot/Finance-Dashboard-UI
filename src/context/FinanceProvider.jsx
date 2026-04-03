import { useCallback, useMemo, useReducer } from 'react'
import { INITIAL_TRANSACTIONS } from '../data/mockTransactions.js'
import { FinanceContext } from './financeContext.js'
import {
  applyFilters,
  computeBalanceSeries,
  computeExpenseByCategory,
  computeTotals,
  sortTransactions,
  uniqueCategories,
} from '../utils/financeDerived.js'

const initialState = {
  transactions: INITIAL_TRANSACTIONS,
  role: 'viewer',
  typeFilter: 'all',
  categoryFilter: 'all',
  dateFrom: null,
  dateTo: null,
  sortField: 'date',
  sortDir: 'desc',
  searchQuery: '',
}

function financeReducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload }
    case 'SET_TYPE_FILTER':
      return { ...state, typeFilter: action.payload }
    case 'SET_CATEGORY_FILTER':
      return { ...state, categoryFilter: action.payload }
    case 'SET_DATE_RANGE':
      return {
        ...state,
        dateFrom: action.payload?.from ?? null,
        dateTo: action.payload?.to ?? null,
      }
    case 'SET_SORT':
      return {
        ...state,
        sortField: action.payload.field,
        sortDir: action.payload.dir,
      }
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload }
    case 'RESET_FILTERS':
      return {
        ...state,
        typeFilter: 'all',
        categoryFilter: 'all',
        dateFrom: null,
        dateTo: null,
        searchQuery: '',
      }
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      }
    case 'UPDATE_TRANSACTION': {
      const { id, ...rest } = action.payload
      return {
        ...state,
        transactions: state.transactions.map((t) => {
          if (t.id !== id) return t
          const next = { ...t }
          for (const key of Object.keys(rest)) {
            if (key === 'id') continue
            const v = rest[key]
            if (v === undefined) continue
            next[key] = key === 'amount' ? Number(v) : v
          }
          return next
        }),
      }
    }
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      }
    default:
      return state
  }
}

function makeTransactionId() {
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState)

  const filters = useMemo(
    () => ({
      typeFilter: state.typeFilter,
      categoryFilter: state.categoryFilter,
      dateFrom: state.dateFrom,
      dateTo: state.dateTo,
      searchQuery: state.searchQuery,
    }),
    [
      state.typeFilter,
      state.categoryFilter,
      state.dateFrom,
      state.dateTo,
      state.searchQuery,
    ],
  )

  const filteredTransactions = useMemo(
    () => applyFilters(state.transactions, filters),
    [state.transactions, filters],
  )

  const sortedFilteredTransactions = useMemo(
    () =>
      sortTransactions(
        filteredTransactions,
        state.sortField,
        state.sortDir,
      ),
    [filteredTransactions, state.sortField, state.sortDir],
  )

  const totalsAll = useMemo(
    () => computeTotals(state.transactions),
    [state.transactions],
  )

  const totalsFiltered = useMemo(
    () => computeTotals(filteredTransactions),
    [filteredTransactions],
  )

  const balanceSeriesFiltered = useMemo(
    () => computeBalanceSeries(filteredTransactions),
    [filteredTransactions],
  )

  const expenseByCategoryFiltered = useMemo(
    () => computeExpenseByCategory(filteredTransactions),
    [filteredTransactions],
  )

  const categoryOptions = useMemo(
    () => uniqueCategories(state.transactions),
    [state.transactions],
  )

  const setRole = useCallback((role) => {
    dispatch({ type: 'SET_ROLE', payload: role })
  }, [])

  const setTypeFilter = useCallback((value) => {
    dispatch({ type: 'SET_TYPE_FILTER', payload: value })
  }, [])

  const setCategoryFilter = useCallback((value) => {
    dispatch({ type: 'SET_CATEGORY_FILTER', payload: value })
  }, [])

  const setDateRange = useCallback((from, to) => {
    dispatch({ type: 'SET_DATE_RANGE', payload: { from, to } })
  }, [])

  const setSort = useCallback((field, dir) => {
    dispatch({ type: 'SET_SORT', payload: { field, dir } })
  }, [])

  const setSearchQuery = useCallback((value) => {
    dispatch({ type: 'SET_SEARCH', payload: value })
  }, [])

  const resetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' })
  }, [])

  const addTransaction = useCallback((partial) => {
    const now = new Date().toISOString()
    const row = {
      id: partial.id ?? makeTransactionId(),
      date: partial.date,
      amount: Number(partial.amount),
      type: partial.type,
      category: partial.category,
      description: partial.description ?? '',
      createdAt: partial.createdAt ?? now,
    }
    dispatch({ type: 'ADD_TRANSACTION', payload: row })
  }, [])

  const updateTransaction = useCallback((id, updates) => {
    dispatch({ type: 'UPDATE_TRANSACTION', payload: { id, ...updates } })
  }, [])

  const deleteTransaction = useCallback((id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id })
  }, [])

  const value = useMemo(
    () => ({
      transactions: state.transactions,
      role: state.role,
      typeFilter: state.typeFilter,
      categoryFilter: state.categoryFilter,
      dateFrom: state.dateFrom,
      dateTo: state.dateTo,
      sortField: state.sortField,
      sortDir: state.sortDir,
      searchQuery: state.searchQuery,
      filteredTransactions,
      sortedFilteredTransactions,
      totalsAll,
      totalsFiltered,
      balanceSeriesFiltered,
      expenseByCategoryFiltered,
      categoryOptions,
      setRole,
      setTypeFilter,
      setCategoryFilter,
      setDateRange,
      setSort,
      setSearchQuery,
      resetFilters,
      addTransaction,
      updateTransaction,
      deleteTransaction,
    }),
    [
      state.transactions,
      state.role,
      state.typeFilter,
      state.categoryFilter,
      state.dateFrom,
      state.dateTo,
      state.sortField,
      state.sortDir,
      state.searchQuery,
      filteredTransactions,
      sortedFilteredTransactions,
      totalsAll,
      totalsFiltered,
      balanceSeriesFiltered,
      expenseByCategoryFiltered,
      categoryOptions,
      setRole,
      setTypeFilter,
      setCategoryFilter,
      setDateRange,
      setSort,
      setSearchQuery,
      resetFilters,
      addTransaction,
      updateTransaction,
      deleteTransaction,
    ],
  )

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  )
}
