import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useFinance } from '../../hooks/useFinance.js'
import { useTheme } from '../../hooks/useTheme.js'
import { formatCurrency } from '../../utils/formatCurrency.js'
import { EmptyState } from '../EmptyState.jsx'

const COLORS = [
  '#10b981',
  '#f43f5e',
  '#6366f1',
  '#f59e0b',
  '#8b5cf6',
  '#06b6d4',
  '#84cc16',
  '#ec4899',
]

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-lg dark:border-slate-600 dark:bg-slate-800">
      <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{name}</p>
      <p className="font-mono text-sm text-slate-600 dark:text-slate-300">{formatCurrency(value)}</p>
    </div>
  )
}

export function SpendingByCategoryChart() {
  const { expenseByCategoryFiltered, resetFilters } = useFinance()
  const { theme } = useTheme()
  const pieStroke = theme === 'dark' ? '#0f172a' : '#fff'
  const data = expenseByCategoryFiltered.map((d) => ({
    name: d.name,
    value: d.value,
  }))

  if (!data.length) {
    return (
      <EmptyState
        title="No expense data"
        description="Spending breakdown appears when there are expenses in the current view."
        action={
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            Clear filters
          </button>
        }
      />
    )
  }

  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={56}
            outerRadius={88}
            paddingAngle={2}
            stroke={pieStroke}
            strokeWidth={2}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<PieTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
