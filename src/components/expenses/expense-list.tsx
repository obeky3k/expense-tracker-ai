'use client';

import { useState } from 'react';
import { Expense, ExpenseFilters } from '@/types/expense';
import { useFilteredExpenses } from '@/hooks/use-expenses';
import ExpenseFiltersComponent from './expense-filters';
import ExpenseItem from './expense-item';
import { List, ShoppingBag } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit?: (expense: Expense) => void;
  onDelete?: (expense: Expense) => void;
  onExport?: () => void;
  loading?: boolean;
}

export default function ExpenseList({
  expenses,
  onEdit,
  onDelete,
  onExport,
  loading = false,
}: ExpenseListProps) {
  const [filters, setFilters] = useState<ExpenseFilters>({});
  const filteredExpenses = useFilteredExpenses(expenses, filters);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-gray-200 rounded w-1/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <div className="bg-primary-600 rounded-lg p-2">
          <List className="h-5 w-5 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
          {expenses.length} total
        </span>
      </div>

      <ExpenseFiltersComponent
        filters={filters}
        onFiltersChange={setFilters}
        onExport={onExport}
        totalExpenses={filteredExpenses.length}
      />

      {filteredExpenses.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-gray-100 rounded-full p-3">
              <ShoppingBag className="h-8 w-8 text-gray-400" />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {expenses.length === 0 ? 'No expenses yet' : 'No expenses match your filters'}
          </h3>
          <p className="text-gray-600 mb-4">
            {expenses.length === 0
              ? "Start tracking your expenses by adding your first one!"
              : "Try adjusting your search or filter criteria."}
          </p>
          {expenses.length === 0 && (
            <a
              href="/add"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"
            >
              Add your first expense
            </a>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredExpenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}