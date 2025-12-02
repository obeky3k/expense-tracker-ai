'use client';

import { useState } from 'react';
import { ExpenseFormData, ExpenseCategory } from '@/types/expense';
import { EXPENSE_CATEGORIES, CATEGORY_ICONS } from '@/lib/constants';
import { formatDateInput } from '@/lib/utils';
import { Save, DollarSign } from 'lucide-react';

interface ExpenseFormProps {
  initialData?: Partial<ExpenseFormData>;
  onSubmit: (data: ExpenseFormData) => Promise<void>;
  onCancel?: () => void;
  isEditing?: boolean;
  loading?: boolean;
}

interface FormErrors {
  amount?: string;
  category?: string;
  description?: string;
  date?: string;
}

export default function ExpenseForm({
  initialData,
  onSubmit,
  onCancel,
  isEditing = false,
  loading = false,
}: ExpenseFormProps) {
  const [formData, setFormData] = useState<ExpenseFormData>({
    amount: initialData?.amount || '',
    category: initialData?.category || 'Other',
    description: initialData?.description || '',
    date: initialData?.date || formatDateInput(new Date()),
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.amount || formData.amount.trim() === '') {
      newErrors.amount = 'Amount is required';
    } else {
      const amount = parseFloat(formData.amount);
      if (isNaN(amount) || amount <= 0) {
        newErrors.amount = 'Amount must be a positive number';
      } else if (amount > 999999) {
        newErrors.amount = 'Amount is too large';
      }
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.description || formData.description.trim() === '') {
      newErrors.description = 'Description is required';
    } else if (formData.description.length > 200) {
      newErrors.description = 'Description must be less than 200 characters';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      if (selectedDate > today) {
        newErrors.date = 'Date cannot be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      if (!isEditing) {
        setFormData({
          amount: '',
          category: 'Other',
          description: '',
          date: formatDateInput(new Date()),
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    field: keyof ExpenseFormData,
    value: string | ExpenseCategory
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <div className="bg-primary-600 rounded-lg p-2">
          <DollarSign className="h-5 w-5 text-white" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">
          {isEditing ? 'Edit Expense' : 'Add New Expense'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
            Amount ($)
          </label>
          <input
            type="number"
            id="amount"
            step="0.01"
            min="0"
            max="999999"
            value={formData.amount}
            onChange={(e) => handleInputChange('amount', e.target.value)}
            className={`input-field ${errors.amount ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
            placeholder="0.00"
            disabled={loading || isSubmitting}
          />
          {errors.amount && (
            <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            id="category"
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value as ExpenseCategory)}
            className={`input-field ${errors.category ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
            disabled={loading || isSubmitting}
          >
            {EXPENSE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {CATEGORY_ICONS[category]} {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-sm text-red-600">{errors.category}</p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <input
            type="text"
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            className={`input-field ${errors.description ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
            placeholder="What did you spend money on?"
            maxLength={200}
            disabled={loading || isSubmitting}
          />
          <div className="mt-1 flex justify-between">
            {errors.description ? (
              <p className="text-sm text-red-600">{errors.description}</p>
            ) : (
              <div />
            )}
            <p className="text-sm text-gray-500">
              {formData.description.length}/200
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className={`input-field ${errors.date ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}`}
            max={formatDateInput(new Date())}
            disabled={loading || isSubmitting}
          />
          {errors.date && (
            <p className="mt-1 text-sm text-red-600">{errors.date}</p>
          )}
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="submit"
            disabled={loading || isSubmitting}
            className="flex items-center justify-center space-x-2 btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {(loading || isSubmitting) ? (
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            <span>{isEditing ? 'Update Expense' : 'Add Expense'}</span>
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={loading || isSubmitting}
              className="btn-secondary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}