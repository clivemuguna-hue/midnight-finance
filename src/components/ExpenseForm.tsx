import { Plus } from 'lucide-react';
import { FormEvent, RefObject, useState } from 'react';
import {
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
  getTodayInputValue,
} from '../types/expense';

interface ExpenseFormProps {
  onAddExpense: (expense: Omit<Expense, 'id' | 'createdAt'>) => void;
  nameInputRef?: RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  name?: string;
  amount?: string;
  date?: string;
  category?: string;
}

export function ExpenseForm({ onAddExpense, nameInputRef }: ExpenseFormProps) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(getTodayInputValue);
  const [category, setCategory] = useState<ExpenseCategory>('Food');
  const [errors, setErrors] = useState<FormErrors>({});
  const [justAdded, setJustAdded] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    if (!trimmedName) {
      nextErrors.name = 'Please enter an expense name.';
    } else if (trimmedName.length > 80) {
      nextErrors.name = 'Expense name must be 80 characters or fewer.';
    }

    const parsedAmount = Number(amount);
    if (!amount.trim()) {
      nextErrors.amount = 'Please enter an amount in KSh.';
    } else if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Amount must be greater than KSh 0.';
    } else if (parsedAmount > 10_000_000) {
      nextErrors.amount = 'Amount cannot exceed KSh 10,000,000.';
    }

    if (!date) {
      nextErrors.date = 'Please select a valid date.';
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      nextErrors.date = 'Date format must be YYYY-MM-DD.';
    }

    if (!(EXPENSE_CATEGORIES as readonly string[]).includes(category)) {
      nextErrors.category = 'Please choose a valid category.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onAddExpense({
      name: name.trim(),
      amount: Math.round(Number(amount) * 100) / 100,
      date,
      category,
    });

    setName('');
    setAmount('');
    setDate(getTodayInputValue());
    setErrors({});
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2200);
  };

  return (
    <section
      id="add-expense"
      aria-labelledby="add-expense-heading"
      className="rounded-xl border border-slate-800 bg-[#172133] p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 id="add-expense-heading" className="font-display text-base font-semibold text-white">
            Add New Expense
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Log a daily purchase to update your budget immediately.
          </p>
        </div>
        {justAdded && (
          <span
            role="status"
            className="text-xs font-medium text-emerald-400 whitespace-nowrap shrink-0"
          >
            Saved
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label htmlFor="expense-name" className="block text-xs font-medium text-slate-300">
            Expense Name
          </label>
          <input
            ref={nameInputRef}
            id="expense-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="e.g. Cafeteria Lunch, Matatu Fare"
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'expense-name-error' : undefined}
            className={`mt-1.5 w-full rounded-lg border bg-[#101827] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/70 ${
              errors.name ? 'border-rose-500/80' : 'border-slate-700/80 hover:border-slate-600'
            }`}
          />
          {errors.name && (
            <p id="expense-name-error" className="mt-1.5 text-xs text-rose-400">
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="expense-amount" className="block text-xs font-medium text-slate-300">
              Amount (KSh)
            </label>
            <input
              id="expense-amount"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="any"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (errors.amount) setErrors((prev) => ({ ...prev, amount: undefined }));
              }}
              placeholder="e.g. 250"
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? 'expense-amount-error' : undefined}
              className={`mt-1.5 w-full rounded-lg border bg-[#101827] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums placeholder:font-sans placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/70 ${
                errors.amount ? 'border-rose-500/80' : 'border-slate-700/80 hover:border-slate-600'
              }`}
            />
            {errors.amount && (
              <p id="expense-amount-error" className="mt-1.5 text-xs text-rose-400">
                {errors.amount}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="expense-date" className="block text-xs font-medium text-slate-300">
              Date
            </label>
            <input
              id="expense-date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
              }}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'expense-date-error' : undefined}
              className={`mt-1.5 w-full rounded-lg border bg-[#101827] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/70 ${
                errors.date ? 'border-rose-500/80' : 'border-slate-700/80 hover:border-slate-600'
              }`}
            />
            {errors.date && (
              <p id="expense-date-error" className="mt-1.5 text-xs text-rose-400">
                {errors.date}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="expense-category" className="block text-xs font-medium text-slate-300">
            Category
          </label>
          <select
            id="expense-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as ExpenseCategory);
              if (errors.category) setErrors((prev) => ({ ...prev, category: undefined }));
            }}
            aria-invalid={Boolean(errors.category)}
            className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#101827] px-3.5 py-2.5 text-sm text-white transition-colors hover:border-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500/70 cursor-pointer"
          >
            {EXPENSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.category}</p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#172133] cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Expense</span>
        </button>
      </form>
    </section>
  );
}
