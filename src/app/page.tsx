'use client';

import { useExpenses, useExpenseSummary } from '@/hooks/use-expenses';
import MainLayout from '@/components/layout/main-layout';
import SummaryCard from '@/components/dashboard/summary-card';
import CategoryBreakdown from '@/components/dashboard/category-breakdown';
import RecentExpenses from '@/components/dashboard/recent-expenses';
import SpendingTrends from '@/components/charts/spending-trends';
import CategoryPieChart from '@/components/charts/category-pie-chart';
import { formatCurrency } from '@/lib/utils';
import {
  DollarSign,
  Calendar,
  TrendingUp,
  ShoppingBag,
  BarChart3,
  Cloud,
  Zap,
  Share2,
  ChevronRight,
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

        {/* Export Center CTA */}
        {expenses.length > 0 && (
          <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-700 rounded-2xl shadow-xl">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative px-8 py-12">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <Cloud className="h-16 w-16 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="text-3xl font-bold mb-2">Introducing Export Center</h3>
                    <p className="text-indigo-100 text-lg mb-4 max-w-2xl">
                      Your cloud-connected data hub. Export, share, and sync your expenses across all your favorite tools with professional templates and team collaboration.
                    </p>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="flex items-center space-x-2">
                        <Zap className="h-5 w-5 text-yellow-300" />
                        <span>Multiple Export Formats</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Share2 className="h-5 w-5 text-green-300" />
                        <span>Team Collaboration</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5 text-blue-300" />
                        <span>Automated Scheduling</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col space-y-3">
                  <a
                    href="/export-center"
                    className="bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-colors duration-200 shadow-lg hover:shadow-xl flex items-center space-x-3 group"
                  >
                    <span>Launch Export Center</span>
                    <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <div className="text-center">
                    <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
                      ✨ NEW FEATURE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}