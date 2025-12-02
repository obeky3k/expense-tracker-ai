'use client';

import { Expense } from '@/types/expense';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '@/lib/constants';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Edit, Trash2, Calendar, Tag } from 'lucide-react';

interface ExpenseItemProps {
  expense: Expense;
  onEdit?: (expense: Expense) => void;
  onDelete?: (expense: Expense) => void;
}

export default function ExpenseItem({ expense, onEdit, onDelete }: ExpenseItemProps) {
  const categoryColor = CATEGORY_COLORS[expense.category];
  const categoryIcon = CATEGORY_ICONS[expense.category];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 flex-1 min-w-0">
          <div
            className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-white font-semibold"
            style={{ backgroundColor: categoryColor }}
          >
            <span className="text-lg">{categoryIcon}</span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {expense.description}
              </h3>
              <div className="flex-shrink-0 ml-4">
                <span className="text-xl font-bold text-gray-900">
                  {formatCurrency(expense.amount)}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Tag className="h-4 w-4" />
                <span>{expense.category}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(expense.date)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          {onEdit && (
            <button
              onClick={() => onEdit(expense)}
              className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors duration-200"
              title="Edit expense"
            >
              <Edit className="h-4 w-4" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(expense)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
              title="Delete expense"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}