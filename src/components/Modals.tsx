import { AlertTriangle, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DEFAULT_MONTHLY_BUDGET, formatKSh } from '../types/expense';

interface ConfirmClearModalProps {
  isOpen: boolean;
  expenseCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmClearModal({
  isOpen,
  expenseCount,
  onConfirm,
  onCancel,
}: ConfirmClearModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="clear-modal-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-xl border border-slate-700/80 bg-[#172133] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="clear-modal-title" className="font-display text-base font-semibold text-white">
                Clear all expenses?
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                This action cannot be undone.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          You are about to permanently delete all{' '}
          <span className="font-mono font-semibold text-white tabular-nums">{expenseCount}</span>{' '}
          recorded {expenseCount === 1 ? 'expense' : 'expenses'} from your browser storage.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-500 cursor-pointer"
          >
            Clear All Expenses
          </button>
        </div>
      </div>
    </div>
  );
}

interface BudgetModalProps {
  isOpen: boolean;
  currentBudget: number;
  onSave: (newBudget: number) => void;
  onClose: () => void;
}

export function BudgetModal({ isOpen, currentBudget, onSave, onClose }: BudgetModalProps) {
  const [value, setValue] = useState(String(currentBudget));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setValue(String(currentBudget));
      setError(null);
    }
  }, [isOpen, currentBudget]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = Number(value);
    if (!value.trim() || !Number.isFinite(parsed) || parsed <= 0) {
      setError('Please enter a valid monthly budget greater than KSh 0.');
      return;
    }
    if (parsed > 10_000_000) {
      setError('Budget cannot exceed KSh 10,000,000.');
      return;
    }
    onSave(Math.round(parsed * 100) / 100);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="budget-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-slate-700/80 bg-[#172133] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="budget-modal-title" className="font-display text-base font-semibold text-white">
              Set Monthly Budget
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Default monthly budget is {formatKSh(DEFAULT_MONTHLY_BUDGET)}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="monthly-budget-input" className="block text-xs font-medium text-slate-300">
              Monthly Budget Amount (KSh)
            </label>
            <input
              id="monthly-budget-input"
              type="number"
              inputMode="decimal"
              min="1"
              step="any"
              autoFocus
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(null);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#101827] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-sky-500/70"
            />
            {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setValue(String(DEFAULT_MONTHLY_BUDGET));
                setError(null);
              }}
              className="text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
            >
              Reset to {formatKSh(DEFAULT_MONTHLY_BUDGET)}
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer"
              >
                Save Budget
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
