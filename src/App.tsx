import { useMemo, useRef, useState } from 'react';
import { BudgetOverview } from './components/BudgetOverview';
import { CategoryBreakdown } from './components/CategoryBreakdown';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { Header } from './components/Header';
import { BudgetModal, ConfirmClearModal } from './components/Modals';
import { useExpensesStorage } from './hooks/useExpensesStorage';
import { ExpenseCategory } from './types/expense';

export default function App() {
  const {
    expenses,
    monthlyBudget,
    addExpense,
    deleteExpense,
    clearAllExpenses,
    updateBudget,
  } = useExpensesStorage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ExpenseCategory | 'All'>('All');
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const totalExpenses = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses],
  );

  const filteredExpenses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return expenses
      .filter((expense) => {
        const matchesCategory =
          selectedCategory === 'All' || expense.category === selectedCategory;
        const matchesSearch =
          query.length === 0 || expense.name.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (a.date !== b.date) {
          return b.date.localeCompare(a.date);
        }
        return b.createdAt - a.createdAt;
      });
  }, [expenses, searchQuery, selectedCategory]);

  const handleFocusAddForm = () => {
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    nameInputRef.current?.focus();
  };

  const handleConfirmClearAll = () => {
    clearAllExpenses();
    setSearchQuery('');
    setSelectedCategory('All');
    setIsClearModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101827] text-slate-50">
      <Header onOpenBudgetModal={() => setIsBudgetModalOpen(true)} />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <BudgetOverview
          monthlyBudget={monthlyBudget}
          totalExpenses={totalExpenses}
          expenseCount={expenses.length}
          onEditBudget={() => setIsBudgetModalOpen(true)}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <ExpenseForm onAddExpense={addExpense} nameInputRef={nameInputRef} />
            <CategoryBreakdown
              expenses={expenses}
              totalExpenses={totalExpenses}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>

          <div className="lg:col-span-7">
            <ExpenseList
              expenses={expenses}
              filteredExpenses={filteredExpenses}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onDeleteExpense={deleteExpense}
              onRequestClearAll={() => setIsClearModalOpen(true)}
              onFocusAddForm={handleFocusAddForm}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/80 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <span className="font-medium text-slate-400">Midnight Finance</span>
          <span>Your money. Your control. Your midnight advantage.</span>
        </div>
      </footer>

      <ConfirmClearModal
        isOpen={isClearModalOpen}
        expenseCount={expenses.length}
        onConfirm={handleConfirmClearAll}
        onCancel={() => setIsClearModalOpen(false)}
      />

      <BudgetModal
        isOpen={isBudgetModalOpen}
        currentBudget={monthlyBudget}
        onSave={updateBudget}
        onClose={() => setIsBudgetModalOpen(false)}
      />
    </div>
  );
}
