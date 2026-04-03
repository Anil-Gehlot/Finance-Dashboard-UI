import { useEffect, useId, useRef, useState } from "react";
import { useFinance } from "../hooks/useFinance.js";

const OPTIONS = [
  { value: "viewer", label: "Viewer" },
  { value: "admin", label: "Admin" },
];

export function RoleDropdown() {
  const { role, setRole } = useFinance();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    function handlePointerDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("pointerdown", handlePointerDown);
    }
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = OPTIONS.find((o) => o.value === role) ?? OPTIONS[0];

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        id={`${listId}-trigger`}
        aria-label="Select role"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen((v) => !v)}
        className="flex min-w-[8.5rem] items-center justify-between gap-2 rounded-xl border border-slate-500/70 bg-slate-800/80 px-3 py-2 text-left text-sm font-semibold text-white shadow-inner outline-none transition hover:border-slate-400 hover:bg-slate-700/90 focus-visible:ring-2 focus-visible:ring-emerald-500/40"
      >
        <span>{current.label}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-slate-300 transition ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-labelledby={`${listId}-trigger`}
          className="absolute right-0 z-50 mt-2 flex min-w-[10rem] flex-col gap-1.5 rounded-2xl border border-slate-600/90 bg-slate-900/98 p-2 shadow-xl ring-1 ring-black/20 backdrop-blur-sm"
        >
          {OPTIONS.map((opt) => {
            const selected = role === opt.value;
            return (
              <li key={opt.value} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setRole(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full rounded-full px-4 py-2 text-left text-sm font-medium transition ${
                    selected
                      ? "bg-emerald-600/90 text-white shadow-sm"
                      : "text-slate-200 hover:bg-slate-700/90"
                  }`}
                >
                  {opt.label}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
