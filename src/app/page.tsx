'use client';

import { useExpenses, useExpenseSummary } from '@/hooks/use-expenses';
import MainLayout from '@/components/layout/main-layout';
import SummaryCard from '@/components/dashboard/summary-card';
import CategoryBreakdown from '@/components/dashboard/category-breakdown';
import RecentExpenses from '@/components/dashboard/recent-expenses';
import SpendingTrends from '@/components/charts/spending-trends';
import CategoryPieChart from '@/components/charts/category-pie-chart';
import { formatCurrency } from '@/lib/utils';
import { ExpenseStorage } from '@/lib/storage';
import {
  DollarSign,
  Calendar,
  TrendingUp,
  ShoppingBag,
  BarChart3,
  Download,
} from 'lucide-react';

export default function Dashboard() {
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

  const handleExportData = () => {
    ExpenseStorage.downloadCsv(expenses);
  };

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
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-600 rounded-lg p-2">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          </div>

          {expenses.length > 0 && (
            <button
              onClick={handleExportData}
              className="flex items-center space-x-2 px-4 py-2 bg-success-600 text-white rounded-lg hover:bg-success-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-success-500 focus:ring-offset-2"
            >
              <Download className="h-4 w-4" />
              <span>Export Data</span>
            </button>
          )}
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
      </div>
    </MainLayout>
  );
}