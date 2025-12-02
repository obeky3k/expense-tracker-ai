'use client';

import { useState } from 'react';
import { useExpenses, useExpenseSummary } from '@/hooks/use-expenses';
import MainLayout from '@/components/layout/main-layout';
import SummaryCard from '@/components/dashboard/summary-card';
import CategoryBreakdown from '@/components/dashboard/category-breakdown';
import RecentExpenses from '@/components/dashboard/recent-expenses';
import SpendingTrends from '@/components/charts/spending-trends';
import CategoryPieChart from '@/components/charts/category-pie-chart';
import ExportModal from '@/components/export/export-modal';
import { formatCurrency } from '@/lib/utils';
import {
  DollarSign,
  Calendar,
  TrendingUp,
  ShoppingBag,
  BarChart3,
  Download,
  Sparkles,
} from 'lucide-react';

export default function Dashboard() {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const { expenses, loading } = useExpenses();
  const summary = useExpenseSummary(expenses);

  const monthlyChange = summary.lastMonth > 0
    ? ((summary.thisMonth - summary.lastMonth) / summary.lastMonth) * 100
    : summary.thisMonth > 0 ? 100 : 0;

  const changeType = monthlyChange > 0 ? 'negative' : monthlyChange < 0 ? 'positive' : 'neutral';
  const changeText = monthlyChange > 0
    ? `+${monthlyChange.toFixed(1)}% from last month`
    : monthlyChange < 0
    ? `${monthlyChange.toFixed(1)}% from last month`
    : 'No change from last month';

  if (loading) {
    return (
      <MainLayout>
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-600 rounded-lg p-2">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="bg-primary-600 rounded-lg p-2">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SummaryCard
            title="Total Spent"
            value={formatCurrency(summary.total)}
            icon={DollarSign}
          />
          <SummaryCard
            title="This Month"
            value={formatCurrency(summary.thisMonth)}
            icon={Calendar}
            change={changeText}
            changeType={changeType}
          />
          <SummaryCard
            title="Daily Average"
            value={formatCurrency(summary.averageDaily)}
            icon={TrendingUp}
          />
          <SummaryCard
            title="Total Expenses"
            value={summary.expenseCount.toString()}
            icon={ShoppingBag}
          />
        </div>

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SpendingTrends expenses={expenses} />
          <CategoryPieChart expenses={expenses} />
        </div>

        {/* Recent Activity and Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentExpenses expenses={expenses} />
          <CategoryBreakdown expenses={expenses} />
        </div>

        {/* Advanced Export Section */}
        {expenses.length > 0 && (
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-white/10 rounded-lg p-3">
                  <Sparkles className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Advanced Data Export</h3>
                  <p className="text-primary-100 mt-1">
                    Export your expenses with custom filtering, multiple formats, and preview options
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsExportModalOpen(true)}
                className="flex items-center space-x-2 bg-white text-primary-600 px-6 py-3 rounded-lg font-medium hover:bg-primary-50 transition-colors duration-200 shadow-md"
              >
                <Download className="h-5 w-5" />
                <span>Open Export Center</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-medium mb-2">Multiple Formats</h4>
                <p className="text-sm text-primary-100">CSV, JSON, and PDF export options</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-medium mb-2">Advanced Filtering</h4>
                <p className="text-sm text-primary-100">Filter by date range, categories, and search</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-medium mb-2">Data Preview</h4>
                <p className="text-sm text-primary-100">Preview your data before exporting</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Export Modal */}
      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        expenses={expenses}
      />
    </MainLayout>
  );
}