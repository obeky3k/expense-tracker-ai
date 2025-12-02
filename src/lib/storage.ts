import { Expense } from '@/types/expense';
import { STORAGE_KEY } from './constants';

export class ExpenseStorage {
  private static isClient(): boolean {
    return typeof window !== 'undefined';
  }

  static getExpenses(): Expense[] {
    if (!this.isClient()) return [];

    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  }

  static saveExpenses(expenses: Expense[]): void {
    if (!this.isClient()) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  }

  static addExpense(expense: Expense): Expense[] {
    const expenses = this.getExpenses();
    const newExpenses = [...expenses, expense];
    this.saveExpenses(newExpenses);
    return newExpenses;
  }

  static updateExpense(id: string, updates: Partial<Expense>): Expense[] {
    const expenses = this.getExpenses();
    const newExpenses = expenses.map(expense =>
      expense.id === id
        ? { ...expense, ...updates, updatedAt: new Date().toISOString() }
        : expense
    );
    this.saveExpenses(newExpenses);
    return newExpenses;
  }

  static deleteExpense(id: string): Expense[] {
    const expenses = this.getExpenses();
    const newExpenses = expenses.filter(expense => expense.id !== id);
    this.saveExpenses(newExpenses);
    return newExpenses;
  }

  static clearAll(): void {
    if (!this.isClient()) return;
    localStorage.removeItem(STORAGE_KEY);
  }

  static exportToCsv(expenses: Expense[]): string {
    const headers = ['Date', 'Category', 'Description', 'Amount'];
    const csvContent = [
      headers.join(','),
      ...expenses.map(expense => [
        expense.date,
        expense.category,
        `"${expense.description.replace(/"/g, '""')}"`,
        expense.amount
      ].join(','))
    ].join('\n');

    return csvContent;
  }

  static downloadCsv(expenses: Expense[]): void {
    if (!this.isClient()) return;

    const csvContent = this.exportToCsv(expenses);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }
}