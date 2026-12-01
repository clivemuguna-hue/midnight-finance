import { SlidersHorizontal } from 'lucide-react';
import { MidnightLogo } from './MidnightLogo';

interface HeaderProps {
  onOpenBudgetModal: () => void;
}

export function Header({ onOpenBudgetModal }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#101827]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
        >
          <MidnightLogo className="h-8 w-8 shrink-0" />
          <span>Midnight Finance</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400"
        >
          <a
            href="#overview"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Overview
          </a>
          <a
            href="#add-expense"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Add Expense
          </a>
          <a
            href="#expenses"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Expenses
          </a>
          <a
            href="#breakdown"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Breakdown
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBudgetModal}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101827] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Set Budget</span>
          </button>
        </div>
      </div>
    </header>
  );
}
