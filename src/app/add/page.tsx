'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useExpenses } from '@/hooks/use-expenses';
import MainLayout from '@/components/layout/main-layout';
import ExpenseForm from '@/components/forms/expense-form';
import { ExpenseFormData } from '@/types/expense';
import { CheckCircle, X } from 'lucide-react';

export default function AddExpensePage() {
  const router = useRouter();
  const { addExpense, error, clearError } = useExpenses();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (formData: ExpenseFormData) => {
    setIsSubmitting(true);
    try {
      await addExpense(formData);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (error) {
      console.error('Error adding expense:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Success Message */}
        {showSuccess && (
          <div className="bg-success-50 border border-success-200 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-success-600" />
              <p className="text-success-800 font-medium">
                Expense added successfully!
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <p className="text-red-800">{error}</p>
              <button
                onClick={clearError}
                className="text-red-600 hover:text-red-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <ExpenseForm
          onSubmit={handleSubmit}
          loading={isSubmitting}
        />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => router.push('/expenses')}
              className="btn-secondary text-left"
            >
              View All Expenses
            </button>
            <button
              onClick={() => router.push('/')}
              className="btn-secondary text-left"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}