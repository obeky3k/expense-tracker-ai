import { useState, useEffect, useMemo } from 'react';
import { Expense, ExpenseFormData, ExpenseFilters, ExpenseSummary } from '@/types/expense';
import { ExpenseStorage } from '@/lib/storage';
import { ExpenseAnalytics } from '@/lib/expense-analytics';
import { generateId } from '@/lib/utils';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedExpenses = ExpenseStorage.getExpenses();
      setExpenses(storedExpenses);
    } catch (err) {
      setError('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  }, []);

  const addExpense = async (formData: ExpenseFormData): Promise<void> => {
    try {
      const now = new Date().toISOString();
      const expense: Expense = {
        id: generateId(),
        amount: parseFloat(formData.amount),
        category: formData.category,
        description: formData.description,
        date: formData.date,
        createdAt: now,
        updatedAt: now,
      };

      const newExpenses = ExpenseStorage.addExpense(expense);
      setExpenses(newExpenses);
    } catch (err) {
      setError('Failed to add expense');
      throw err;
    }
  };

  const updateExpense = async (id: string, updates: Partial<ExpenseFormData>): Promise<void> => {
    try {
      const processedUpdates: Partial<Expense> = {};
      if (updates.amount) processedUpdates.amount = parseFloat(updates.amount);
      if (updates.category) processedUpdates.category = updates.category;
      if (updates.description) processedUpdates.description = updates.description;
      if (updates.date) processedUpdates.date = updates.date;

      const newExpenses = ExpenseStorage.updateExpense(id, processedUpdates);
      setExpenses(newExpenses);
    } catch (err) {
      setError('Failed to update expense');
      throw err;
    }
  };

  const deleteExpense = async (id: string): Promise<void> => {
    try {
      const newExpenses = ExpenseStorage.deleteExpense(id);
      setExpenses(newExpenses);
    } catch (err) {
      setError('Failed to delete expense');
      throw err;
    }
  };

  const exportToCsv = (): void => {
    ExpenseStorage.downloadCsv(expenses);
  };

  const clearError = (): void => {
    setError(null);
  };

  return {
    expenses,
    loading,
    error,
    addExpense,
    updateExpense,
    deleteExpense,
    exportToCsv,
    clearError,
  };
}

export function useFilteredExpenses(expenses: Expense[], filters: ExpenseFilters) {
  return useMemo(() => {
    let filtered = [...expenses];

    if (filters.category) {
      filtered = filtered.filter(expense => expense.category === filters.category);
    }

    if (filters.startDate) {
      filtered = filtered.filter(expense => expense.date >= filters.startDate!);
    }

    if (filters.endDate) {
      filtered = filtered.filter(expense => expense.date <= filters.endDate!);
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(expense =>
        expense.description.toLowerCase().includes(query) ||
        expense.category.toLowerCase().includes(query)
      );
    }

    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [expenses, filters]);
}

export function useExpenseSummary(expenses: Expense[]): ExpenseSummary {
  return useMemo(() => {
    return ExpenseAnalytics.calculateSummary(expenses);
  }, [expenses]);
}