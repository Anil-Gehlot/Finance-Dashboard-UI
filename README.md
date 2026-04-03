# Finance Dashboard UI

A single-page **finance dashboard** built with React and Vite. Currency is formatted in **INR**. Data is **mock + in-memory** (no backend); refreshing the page resets transactions to the seed dataset.

---

## Core requirements (assignment)

Below is how this project maps to the brief’s **core requirements**.

### 1. Dashboard overview

**Required**

- Summary cards such as **Total Balance**, **Income**, and **Expenses**
- At least one **time-based** visualization (e.g. balance trend)
- At least one **categorical** visualization (e.g. spending breakdown)

**Implemented**

- **Summary cards** — Three cards (balance, income, expenses), using totals that follow the current filters (`SummaryCards` + derived totals in `FinanceProvider`).
- **Time-based chart** — Area chart of **cumulative balance over time** for transactions in the current filter view (`BalanceTrendChart`, Recharts).
- **Categorical chart** — Donut chart of **expense totals by category** for the current filter view (`SpendingByCategoryChart`, Recharts).

---

### 2. Transactions section

**Required**

- List transactions with: **Date**, **Amount**, **Category**, **Type** (income or expense)
- **Simple filtering**
- **Sorting or search** (both improve usability)

**Implemented**

- Table (responsive scroll) with date, description, category, type badge, and amount.
- **Filters**: type (all / income / expense), category, **search** (description or category).
- **Sort**: by date, amount, category, or type; ascending or descending.
- **Empty state** when no rows match filters, with a control to reset filters.

---

### 3. Basic role-based UI

**Required**

- No full RBAC or backend — **simulate roles on the frontend** and change UI behavior.
- Example: **Viewer** can only see data; **Admin** can add or edit transactions.
- Switch roles via **dropdown or toggle** for demonstration.

**Implemented**

- **`FinanceProvider`** holds `role`: `viewer` | `admin`.
- **Viewer** — Read-only: no “Add transaction”, no row **Edit**, no actions column.
- **Admin** — **Add** (opens modal), **Edit** per row, **Delete** inside the modal; uses `addTransaction` / `updateTransaction` / `deleteTransaction`.
- **Role** control in the header: custom **dropdown** (`RoleDropdown`) to switch Viewer / Admin.

---

### 4. Insights section

**Required**

- Examples: **highest spending category**, **monthly comparison**, **any useful observation** from the data.

**Implemented**

- **Highest spending category** — Name, amount, and % of total expenses (full dataset).
- **Monthly expense comparison** — Current vs previous calendar month, with % change when applicable.
- **Largest single expense** in the current calendar month — amount, category, description.

(Insights use the **full** transaction list, not the active table filters.)

---

### 5. State management

**Required**

- Handle state such as: **transactions**, **filters**, **selected role**.
- Any approach (Context, Redux, Zustand, etc.) if managed clearly.

**Implemented**

- **React Context + `useReducer`** in `FinanceProvider` (`src/context/FinanceProvider.jsx`): transactions, role, type/category filters, sort field/direction, search query; derived lists and totals via `useMemo`.
- **`ThemeProvider`** for light/dark theme (`src/context/ThemeProvider.jsx`).
- Hooks: `useFinance`, `useTheme`.

---

### 6. UI and UX expectations

**Required**

- Clean, readable design
- Works on **different screen sizes**
- Handles **empty or no data** gracefully

**Implemented**

- **Tailwind CSS** layout, typography, and spacing; header + sections + footer.
- **Responsive** grid and stacked layouts; horizontal scroll for wide tables on small screens.
- **Empty states** for charts and transaction list when there is no data or no matches; filter reset actions where relevant.

---

## Optional enhancements (assignment)

These are **not required** but can strengthen a submission. Status in this repo:

| Enhancement | Status |
|-------------|--------|
| **Dark mode** | Implemented — toggle in header. |
| **Data persistence (local storage)** | **Partial** — theme only. Transaction data is **not** persisted (resets on refresh). |
| **Animations or transitions** | Light use — e.g. theme/color transitions, hover states; no heavy animation library. |
| **Advanced filtering or grouping** | **Basic** filtering and sort only (no date-range UI, no grouping beyond category filters). |

---

## Tech stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Recharts** for charts
- **Context** + **useReducer** for finance state; separate theme context

## Project layout (high level)

```
src/
  components/     # Sections, charts, modal, RoleDropdown
  context/        # FinanceProvider, ThemeProvider
  data/           # Mock transactions
  hooks/          # useFinance, useTheme
  utils/          # Currency, derived stats, insights helpers
  App.jsx
  main.jsx
  index.css
```

## Limitations (by design)

- **No backend** — mock data and client state only.
- **RBAC is simulated** — no auth or server checks.


