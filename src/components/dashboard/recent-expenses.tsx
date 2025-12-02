'use client';

import { Expense } from '@/types/expense';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '@/lib/constants';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface RecentExpensesProps {
  expenses: Expense[];
  limit?: number;
}

export default function RecentExpenses({ expenses, limit = 5 }: RecentExpensesProps) {
  const recentExpenses = expenses
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-primary-100 rounded-lg p-2">
            <Clock className="h-5 w-5 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Recent Expenses</h3>
        </div>
        {expenses.length > limit && (
          <Link
            href="/expenses"
            className="flex items-center space-x-1 text-sm text-primary-600 hover:text-primary-700 transition-colors duration-200"
          >
            <span>View all</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {recentExpenses.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">No recent expenses</p>
          <Link
            href="/add"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 transition-colors duration-200"
          >
            Add your first expense
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {recentExpenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              <div className="flex items-center space-x-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-semibold"
                  style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}
                >
                  <span className="text-xs">{CATEGORY_ICONS[expense.category]}</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900 truncate max-w-48">
                    {expense.description}
                  </p>
                  <p className="text-sm text-gray-600">
                    {expense.category} • {formatDate(expense.date)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  {formatCurrency(expense.amount)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}