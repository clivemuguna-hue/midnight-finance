import { AlertOctagon, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { formatKSh } from '../types/expense';

interface BudgetOverviewProps {
  monthlyBudget: number;
  totalExpenses: number;
  expenseCount: number;
  onEditBudget: () => void;
}

export function BudgetOverview({
  monthlyBudget,
  totalExpenses,
  expenseCount,
  onEditBudget,
}: BudgetOverviewProps) {
  const remainingBalance = monthlyBudget - totalExpenses;
  const rawPercent = monthlyBudget > 0 ? (totalExpenses / monthlyBudget) * 100 : 0;
  const clampedPercent = Math.min(Math.max(rawPercent, 0), 100);
  const isOverBudget = totalExpenses > monthlyBudget;
  const isApproachingBudget = !isOverBudget && rawPercent >= 80;

  const progressBarColor = isOverBudget
    ? 'bg-rose-500'
    : isApproachingBudget
      ? 'bg-amber-400'
      : 'bg-sky-500';

  const balanceColor = isOverBudget
    ? 'text-rose-400'
    : isApproachingBudget
      ? 'text-amber-300'
      : 'text-emerald-400';

  return (
    <section id="overview" aria-labelledby="overview-heading" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1
            id="overview-heading"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance"
          >
            Monthly Budget Overview
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Your money. Your control. Your midnight advantage.
          </p>
        </div>
        <button
          type="button"
          onClick={onEditBudget}
          className="self-start sm:self-auto text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
        >
          Adjust monthly limit
        </button>
      </div>

      {/* Warning Banner when approaching or exceeding budget */}
      {isOverBudget && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3.5 text-rose-200"
        >
          <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
          <div className="text-sm leading-relaxed">
            <span className="font-semibold text-rose-300">Budget exceeded: </span>
            You have spent{' '}
            <span className="font-mono font-semibold tabular-nums text-white">
              {formatKSh(totalExpenses - monthlyBudget)}
            </span>{' '}
            above your monthly budget of{' '}
            <span className="font-mono tabular-nums text-white">{formatKSh(monthlyBudget)}</span>.
            Review non-essential categories to bring spending back on track.
          </div>
        </motion.div>
      )}

      {isApproachingBudget && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          role="status"
          className="flex items-start gap-3 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3.5 text-amber-100"
        >
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
          <div className="text-sm leading-relaxed">
            <span className="font-semibold text-amber-300">Approaching budget limit: </span>
            You have used{' '}
            <span className="font-mono font-semibold tabular-nums text-white">
              {rawPercent.toFixed(0)}%
            </span>{' '}
            of your monthly budget, with{' '}
            <span className="font-mono font-semibold tabular-nums text-white">
              {formatKSh(remainingBalance)}
            </span>{' '}
            left for the rest of the month.
          </div>
        </motion.div>
      )}

      {/* 3-Column KPI Strip */}
      <div className="grid grid-cols-1 divide-y divide-slate-800 rounded-xl border border-slate-800 bg-[#172133] md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="p-5 sm:p-6">
          <p className="text-sm font-medium text-slate-400">Total Monthly Budget</p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
            {formatKSh(monthlyBudget)}
          </p>
          <p className="mt-1.5 text-xs text-slate-400">
            Monthly spending cap
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-sm font-medium text-slate-400">Total Expenses</p>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl">
            {formatKSh(totalExpenses)}
          </p>
          <p className="mt-1.5 text-xs text-slate-400 tabular-nums">
            {expenseCount} {expenseCount === 1 ? 'recorded entry' : 'recorded entries'}
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-sm font-medium text-slate-400">Remaining Balance</p>
          <p
            className={`mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl ${balanceColor}`}
          >
            {formatKSh(remainingBalance)}
          </p>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400">
            {isOverBudget ? (
              <>
                <AlertOctagon className="h-3.5 w-3.5 text-rose-400 shrink-0" aria-hidden="true" />
                <span className="text-rose-300">Over monthly limit</span>
              </>
            ) : isApproachingBudget ? (
              <>
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span className="text-amber-300">Under 20% remaining</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Within monthly budget</span>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Budget Progress Bar */}
      <div className="rounded-xl border border-slate-800 bg-[#172133] p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-white">
              Budget Utilization
            </h2>
            <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
              {formatKSh(totalExpenses)} spent of {formatKSh(monthlyBudget)}
            </p>
          </div>
          <span
            className={`font-mono text-lg font-semibold tabular-nums ${
              isOverBudget
                ? 'text-rose-400'
                : isApproachingBudget
                  ? 'text-amber-300'
                  : 'text-sky-400'
            }`}
          >
            {rawPercent.toFixed(1)}%
          </span>
        </div>

        <div
          className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-900/90 ring-1 ring-inset ring-slate-800"
          role="progressbar"
          aria-valuenow={Math.round(rawPercent)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Percentage of monthly budget spent"
        >
          <div
            className={`h-full origin-left rounded-full transition-transform duration-300 ease-out ${progressBarColor}`}
            style={{
              width: '100%',
              transform: `scaleX(${clampedPercent / 100})`,
            }}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
          <span>KSh 0</span>
          <span>80% warning ({formatKSh(monthlyBudget * 0.8)})</span>
          <span>{formatKSh(monthlyBudget)}</span>
        </div>
      </div>
    </section>
  );
}
