import { useMemo } from 'react';
import {
  CATEGORY_ACCENTS,
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  formatKSh,
} from '../types/expense';

interface CategoryBreakdownProps {
  expenses: Expense[];
  totalExpenses: number;
  selectedCategory: ExpenseCategory | 'All';
  onSelectCategory: (category: ExpenseCategory | 'All') => void;
}

export function CategoryBreakdown({
  expenses,
  totalExpenses,
  selectedCategory,
  onSelectCategory,
}: CategoryBreakdownProps) {
  const breakdown = useMemo(() => {
    const totals = new Map<ExpenseCategory, { amount: number; count: number }>();
    for (const cat of EXPENSE_CATEGORIES) {
      totals.set(cat, { amount: 0, count: 0 });
    }
    for (const exp of expenses) {
      const current = totals.get(exp.category) ?? { amount: 0, count: 0 };
      totals.set(exp.category, {
        amount: current.amount + exp.amount,
        count: current.count + 1,
      });
    }

    return EXPENSE_CATEGORIES.map((category) => {
      const entry = totals.get(category)!;
      const percentage = totalExpenses > 0 ? (entry.amount / totalExpenses) * 100 : 0;
      return {
        category,
        amount: entry.amount,
        count: entry.count,
        percentage,
      };
    }).sort((a, b) => b.amount - a.amount);
  }, [expenses, totalExpenses]);

  return (
    <section
      id="breakdown"
      aria-labelledby="breakdown-heading"
      className="rounded-xl border border-slate-800 bg-[#172133] p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 id="breakdown-heading" className="font-display text-base font-semibold text-white">
            Spending by Category
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Select any category below to filter your expense list.
          </p>
        </div>
        {selectedCategory !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Show all
          </button>
        )}
      </div>

      <div className="mt-5 space-y-3.5">
        {breakdown.map(({ category, amount, count, percentage }) => {
          const accent = CATEGORY_ACCENTS[category];
          const isSelected = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(isSelected ? 'All' : category)}
              className={`w-full text-left rounded-lg px-3 py-2.5 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                isSelected
                  ? 'bg-slate-800/90 ring-1 ring-sky-500/60'
                  : 'hover:bg-slate-800/45'
              }`}
            >
              <div className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-medium text-slate-100 truncate">{category}</span>
                  <span className="text-xs text-slate-400 tabular-nums shrink-0">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <div className="flex items-baseline gap-2.5 shrink-0 font-mono tabular-nums">
                  <span className="text-xs text-slate-400">{percentage.toFixed(0)}%</span>
                  <span className="font-medium text-white">{formatKSh(amount)}</span>
                </div>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                <div
                  className={`h-full origin-left rounded-full transition-transform duration-300 ease-out ${accent.bar}`}
                  style={{
                    width: '100%',
                    transform: `scaleX(${Math.min(percentage, 100) / 100})`,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
