import { DashboardOverview } from "./components/DashboardOverview.jsx";
import { Header } from "./components/Header.jsx";
import { InsightsSection } from "./components/InsightsSection.jsx";
import { TransactionsSection } from "./components/TransactionsSection.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_55%)]"
        aria-hidden
      />
      <Header />
      <main className="relative mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <DashboardOverview />
        <TransactionsSection />
        <InsightsSection />
      </main>
      <footer className="relative border-t border-slate-200/80 bg-white/90 py-8 text-center text-xs text-slate-500 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-400">
        Finance Dashboard · mock data · use the role switch to preview Viewer vs
        Admin
      </footer>
    </div>
  );
}

export default App;
