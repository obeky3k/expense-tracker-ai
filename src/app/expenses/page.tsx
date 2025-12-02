'use client';

import { useState } from 'react';
import { useExpenses } from '@/hooks/use-expenses';
import MainLayout from '@/components/layout/main-layout';
import ExpenseList from '@/components/expenses/expense-list';
import ExpenseForm from '@/components/forms/expense-form';
import { Expense, ExpenseFormData } from '@/types/expense';
import { Trash2, X, Edit } from 'lucide-react';

export default function ExpensesPage() {
  const {
    expenses,
    loading,
    error,
    updateExpense,
    deleteExpense,
    exportToCsv,
    clearError,
  } = useExpenses();

  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingExpense, setDeletingExpense] = useState<Expense | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
  };

  const handleEditSubmit = async (formData: ExpenseFormData) => {
    if (!editingExpense) return;

    try {
      await updateExpense(editingExpense.id, formData);
      setEditingExpense(null);
    } catch (error) {
      console.error('Error updating expense:', error);
    }
  };

  const handleDelete = (expense: Expense) => {
    setDeletingExpense(expense);
  };

  const confirmDelete = async () => {
    if (!deletingExpense) return;

    setIsDeleting(true);
    try {
      await deleteExpense(deletingExpense.id);
      setDeletingExpense(null);
    } catch (error) {
      console.error('Error deleting expense:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleExport = () => {
    exportToCsv();
  };

  if (error) {
    return (
      <MainLayout>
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
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <ExpenseList
          expenses={expenses}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onExport={handleExport}
          loading={loading}
        />

        {/* Edit Modal */}
        {editingExpense && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Edit Expense</h2>
                  <button
                    onClick={() => setEditingExpense(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <ExpenseForm
                  initialData={{
                    amount: editingExpense.amount.toString(),
                    category: editingExpense.category,
                    description: editingExpense.description,
                    date: editingExpense.date,
                  }}
                  onSubmit={handleEditSubmit}
                  onCancel={() => setEditingExpense(null)}
                  isEditing
                />
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deletingExpense && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-red-100 rounded-lg p-2">
                  <Trash2 className="h-5 w-5 text-red-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900">Delete Expense</h2>
              </div>

              <p className="text-gray-600 mb-6">
                Are you sure you want to delete &ldquo;{deletingExpense.description}&rdquo;? This action cannot be undone.
              </p>

              <div className="flex space-x-4">
                <button
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="flex-1 btn-danger disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mx-auto" />
                  ) : (
                    'Delete'
                  )}
                </button>
                <button
                  onClick={() => setDeletingExpense(null)}
                  disabled={isDeleting}
                  className="flex-1 btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}