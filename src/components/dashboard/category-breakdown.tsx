'use client';

import { Expense } from '@/types/expense';
import { ExpenseAnalytics } from '@/lib/expense-analytics';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import { PieChart } from 'lucide-react';

interface CategoryBreakdownProps {
  expenses: Expense[];
}

export default function CategoryBreakdown({ expenses }: CategoryBreakdownProps) {
  const breakdown = ExpenseAnalytics.getCategoryBreakdown(expenses);

  if (breakdown.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-primary-100 rounded-lg p-2">
            <PieChart className="h-5 w-5 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Category Breakdown</h3>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-600">No expenses to show breakdown</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-primary-100 rounded-lg p-2">
          <PieChart className="h-5 w-5 text-primary-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Category Breakdown</h3>
      </div>

      <div className="space-y-4">
        {breakdown.map((category) => (
          <div key={category.name} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[category.name] }}
              />
              <div className="flex items-center space-x-2">
                <span className="text-lg">{CATEGORY_ICONS[category.name]}</span>
                <span className="font-medium text-gray-900">{category.name}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-gray-900">
                {formatCurrency(category.value)}
              </div>
              <div className="text-sm text-gray-600">
                {category.percentage.toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div className="h-full flex">
            {breakdown.map((category, index) => (
              <div
                key={category.name}
                className="h-full transition-all duration-300"
                style={{
                  width: `${category.percentage}%`,
                  backgroundColor: CATEGORY_COLORS[category.name],
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}