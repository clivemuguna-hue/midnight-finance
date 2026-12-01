import { Receipt, Search, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CATEGORY_ACCENTS,
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  formatExpenseDate,
  formatKSh,
} from '../types/expense';

interface ExpenseListProps {
  expenses: Expense[];
  filteredExpenses: Expense[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: ExpenseCategory | 'All';
  onCategoryChange: (category: ExpenseCategory | 'All') => void;
  onDeleteExpense: (id: string) => void;
  onRequestClearAll: () => void;
  onFocusAddForm: () => void;
}

export function ExpenseList({
  expenses,
  filteredExpenses,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onDeleteExpense,
  onRequestClearAll,
  onFocusAddForm,
}: ExpenseListProps) {
  const hasActiveFilters = searchQuery.trim().length > 0 || selectedCategory !== 'All';
  const filteredTotal = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);

  const resetFilters = () => {
    onSearchChange('');
    onCategoryChange('All');
  };

  return (
    <section
      id="expenses"
      aria-labelledby="expenses-heading"
      className="rounded-xl border border-slate-800 bg-[#172133] p-5 sm:p-6"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="expenses-heading" className="font-display text-base font-semibold text-white">
            Expense History
          </h2>
          <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
            {hasActiveFilters
              ? `Showing ${filteredExpenses.length} of ${expenses.length} expenses · ${formatKSh(filteredTotal)}`
              : `${expenses.length} ${expenses.length === 1 ? 'expense' : 'expenses'} recorded`}
          </p>
        </div>

        <button
          type="button"
          onClick={onRequestClearAll}
          disabled={expenses.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700/80 disabled:hover:bg-transparent disabled:hover:text-slate-300 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Search and Category Filter Controls */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-7">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search expenses by name..."
            aria-label="Search expenses by name"
            className="w-full rounded-lg border border-slate-700/80 bg-[#101827] py-2.5 pl-9 pr-9 text-sm text-white placeholder:text-slate-500 transition-colors hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500/70"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="sm:col-span-5">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value as ExpenseCategory | 'All')}
            aria-label="Filter expenses by category"
            className="w-full rounded-lg border border-slate-700/80 bg-[#101827] px-3.5 py-2.5 text-sm text-white transition-colors hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500/70 cursor-pointer"
          >
            <option value="All">All Categories</option>
            {EXPENSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Empty States or Expense List */}
      {expenses.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center border-t border-slate-800 px-6 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800/80 text-slate-300">
            <Receipt className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-display text-base font-semibold text-white">
            No expenses recorded yet
          </h3>
          <p className="mt-1.5 max-w-sm text-sm text-slate-400">
            Add your first expense using the form to start tracking your monthly budget in Kenyan Shillings.
          </p>
          <button
            type="button"
            onClick={onFocusAddForm}
            className="mt-5 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
          >
            Add First Expense
          </button>
        </div>
      ) : filteredExpenses.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center border-t border-slate-800 px-6 py-10 text-center">
          <h3 className="font-display text-base font-semibold text-white">
            No matching expenses
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-400">
            No expenses matched your current search or category filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-5 border-t border-slate-800">
          {/* Desktop Table Header */}
          <div className="hidden sm:grid sm:grid-cols-12 sm:items-center sm:gap-4 border-b border-slate-800 py-2.5 text-xs font-medium text-slate-400">
            <div className="sm:col-span-5">Expense</div>
            <div className="sm:col-span-2">Category</div>
            <div className="sm:col-span-2">Date</div>
            <div className="sm:col-span-2 text-right">Amount</div>
            <div className="sm:col-span-1 text-right">Action</div>
          </div>

          <ul className="divide-y divide-slate-800/90" aria-label="List of expenses">
            <AnimatePresence initial={false}>
              {filteredExpenses.map((expense) => {
                const categoryColor = CATEGORY_ACCENTS[expense.category].text;
                return (
                  <motion.li
                    key={expense.id}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="-mx-2 rounded-lg px-2 py-3.5 transition-colors hover:bg-slate-800/35"
                  >
                    {/* Desktop Row */}
                    <div className="hidden sm:grid sm:grid-cols-12 sm:items-center sm:gap-4">
                      <div className="sm:col-span-5 min-w-0">
                        <p className="truncate text-sm font-medium text-white" title={expense.name}>
                          {expense.name}
                        </p>
                      </div>
                      <div className="sm:col-span-2">
                        <span className={`text-xs font-medium ${categoryColor}`}>
                          {expense.category}
                        </span>
                      </div>
                      <div className="sm:col-span-2 font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
                        {formatExpenseDate(expense.date)}
                      </div>
                      <div className="sm:col-span-2 text-right font-mono text-sm font-semibold text-white tabular-nums whitespace-nowrap">
                        {formatKSh(expense.amount)}
                      </div>
                      <div className="sm:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onDeleteExpense(expense.id)}
                          aria-label={`Delete ${expense.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Mobile Row */}
                    <div className="flex items-center justify-between gap-3 sm:hidden">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-white">{expense.name}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                          <span className={`font-medium ${categoryColor}`}>{expense.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatExpenseDate(expense.date)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-sm font-semibold text-white tabular-nums">
                          {formatKSh(expense.amount)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDeleteExpense(expense.id)}
                          aria-label={`Delete ${expense.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        </div>
      )}
    </section>
  );
}
