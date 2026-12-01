import { useEffect, useState } from 'react';
import {
  DEFAULT_MONTHLY_BUDGET,
  EXPENSE_CATEGORIES,
  Expense,
  ExpenseCategory,
} from '../types/expense';

const EXPENSES_STORAGE_KEY = 'student_expense_tracker_expenses_v1';
const BUDGET_STORAGE_KEY = 'student_expense_tracker_budget_v1';

function isValidCategory(value: unknown): value is ExpenseCategory {
  return typeof value === 'string' && (EXPENSE_CATEGORIES as readonly string[]).includes(value);
}

function loadInitialExpenses(): Expense[] {
  try {
    const raw = window.localStorage.getItem(EXPENSES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is Expense => {
      if (!item || typeof item !== 'object') return false;
      const record = item as Record<string, unknown>;
      return (
        typeof record.id === 'string' &&
        typeof record.name === 'string' &&
        typeof record.amount === 'number' &&
        Number.isFinite(record.amount) &&
        record.amount > 0 &&
        typeof record.date === 'string' &&
        isValidCategory(record.category) &&
        typeof record.createdAt === 'number'
      );
    });
  } catch {
    return [];
  }
}

function loadInitialBudget(): number {
  try {
    const raw = window.localStorage.getItem(BUDGET_STORAGE_KEY);
    if (!raw) return DEFAULT_MONTHLY_BUDGET;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      return DEFAULT_MONTHLY_BUDGET;
    }
    return parsed;
  } catch {
    return DEFAULT_MONTHLY_BUDGET;
  }
}

export function useExpensesStorage() {
  const [expenses, setExpenses] = useState<Expense[]>(loadInitialExpenses);
  const [monthlyBudget, setMonthlyBudget] = useState<number>(loadInitialBudget);

  useEffect(() => {
    try {
      window.localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // Ignore storage quota or private-browsing write errors gracefully
    }
  }, [expenses]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BUDGET_STORAGE_KEY, String(monthlyBudget));
    } catch {
      // Ignore storage quota or private-browsing write errors gracefully
    }
  }, [monthlyBudget]);

  const addExpense = (input: Omit<Expense, 'id' | 'createdAt'>) => {
    const newExpense: Expense = {
      ...input,
      id:
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      createdAt: Date.now(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const clearAllExpenses = () => {
    setExpenses([]);
  };

  const updateBudget = (newBudget: number) => {
    if (Number.isFinite(newBudget) && newBudget > 0) {
      setMonthlyBudget(newBudget);
    }
  };

  return {
    expenses,
    monthlyBudget,
    addExpense,
    deleteExpense,
    clearAllExpenses,
    updateBudget,
  };
}
