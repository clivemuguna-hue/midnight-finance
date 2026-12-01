export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Education',
  'Entertainment',
  'Shopping',
  'Others',
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];

export interface Expense {
  id: string;
  name: string;
  amount: number;
  date: string; // YYYY-MM-DD
  category: ExpenseCategory;
  createdAt: number;
}

export const DEFAULT_MONTHLY_BUDGET = 5000;

export const CATEGORY_ACCENTS: Record<ExpenseCategory, { bar: string; text: string }> = {
  Food: { bar: 'bg-sky-400', text: 'text-sky-400' },
  Transport: { bar: 'bg-indigo-400', text: 'text-indigo-400' },
  Education: { bar: 'bg-emerald-400', text: 'text-emerald-400' },
  Entertainment: { bar: 'bg-amber-400', text: 'text-amber-400' },
  Shopping: { bar: 'bg-rose-400', text: 'text-rose-400' },
  Others: { bar: 'bg-slate-400', text: 'text-slate-400' },
};

export function formatKSh(amount: number): string {
  const abs = Math.abs(amount);
  const hasDecimals = Math.round(abs * 100) % 100 !== 0;
  const formatted = new Intl.NumberFormat('en-KE', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(abs);
  return amount < 0 ? `-KSh ${formatted}` : `KSh ${formatted}`;
}

export function formatExpenseDate(dateString: string): string {
  if (!dateString) return '';
  const parts = dateString.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateString;
  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('en-KE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function getTodayInputValue(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
