import { Expense, ExpenseSummary, ExpenseCategory } from '@/types/expense';
import { startOfMonth, endOfMonth, subMonths, isWithinInterval, parseISO } from 'date-fns';

export class ExpenseAnalytics {
  static calculateSummary(expenses: Expense[]): ExpenseSummary {
    const now = new Date();
    const thisMonth = {
      start: startOfMonth(now),
      end: endOfMonth(now),
    };
    const lastMonth = {
      start: startOfMonth(subMonths(now, 1)),
      end: endOfMonth(subMonths(now, 1)),
    };

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    const thisMonthExpenses = expenses.filter(expense =>
      isWithinInterval(parseISO(expense.date), thisMonth)
    );
    const thisMonthTotal = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);

    const lastMonthExpenses = expenses.filter(expense =>
      isWithinInterval(parseISO(expense.date), lastMonth)
    );
    const lastMonthTotal = lastMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);

    const byCategory: Record<ExpenseCategory, number> = {
      Food: 0,
      Transportation: 0,
      Entertainment: 0,
      Shopping: 0,
      Bills: 0,
      Other: 0,
    };

    expenses.forEach(expense => {
      byCategory[expense.category] += expense.amount;
    });

    const topCategory = Object.entries(byCategory).reduce((max, [category, amount]) =>
      amount > max.amount ? { category: category as ExpenseCategory, amount } : max,
      { category: null as ExpenseCategory | null, amount: 0 }
    ).category;

    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const averageDaily = thisMonthTotal / daysInMonth;

    return {
      total,
      thisMonth: thisMonthTotal,
      lastMonth: lastMonthTotal,
      byCategory,
      topCategory,
      averageDaily,
      expenseCount: expenses.length,
    };
  }

  static getMonthlyTrends(expenses: Expense[], months: number = 6): Array<{ month: string; amount: number }> {
    const now = new Date();
    const trends: Array<{ month: string; amount: number }> = [];

    for (let i = months - 1; i >= 0; i--) {
      const targetMonth = subMonths(now, i);
      const monthStart = startOfMonth(targetMonth);
      const monthEnd = endOfMonth(targetMonth);

      const monthlyExpenses = expenses.filter(expense =>
        isWithinInterval(parseISO(expense.date), { start: monthStart, end: monthEnd })
      );

      const amount = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

      trends.push({
        month: targetMonth.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        amount,
      });
    }

    return trends;
  }

  static getCategoryBreakdown(expenses: Expense[]): Array<{ name: ExpenseCategory; value: number; percentage: number }> {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const byCategory: Record<ExpenseCategory, number> = {
      Food: 0,
      Transportation: 0,
      Entertainment: 0,
      Shopping: 0,
      Bills: 0,
      Other: 0,
    };

    expenses.forEach(expense => {
      byCategory[expense.category] += expense.amount;
    });

    return Object.entries(byCategory)
      .map(([category, value]) => ({
        name: category as ExpenseCategory,
        value,
        percentage: total > 0 ? (value / total) * 100 : 0,
      }))
      .filter(item => item.value > 0)
      .sort((a, b) => b.value - a.value);
  }
}