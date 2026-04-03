import { useFinance } from '../hooks/useFinance.js'

const nav = [
  { href: '#overview', label: 'Overview' },
  { href: '#transactions', label: 'Transactions' },
  { href: '#insights', label: 'Insights' },
]

export function Header() {
  const { role, setRole } = useFinance()

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-900/90 shadow-lg shadow-slate-900/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 shadow-lg shadow-emerald-900/30">
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-emerald-400/90">
              Personal finance
            </p>
            <h1 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              Finance Dashboard
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <nav className="flex flex-wrap gap-1 rounded-lg bg-slate-800/80 p-1">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-700/80 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <label className="flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/90 px-3 py-2 text-sm text-slate-200">
            <span className="hidden sm:inline text-slate-400">Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="cursor-pointer bg-transparent font-medium text-white outline-none"
              aria-label="Switch role"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </label>
        </div>
      </div>
    </header>
  )
}
