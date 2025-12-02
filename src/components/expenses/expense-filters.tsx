'use client';

import { useState, useEffect } from 'react';
import { ExpenseFilters, ExpenseCategory } from '@/types/expense';
import { EXPENSE_CATEGORIES } from '@/lib/constants';
import { formatDateInput, debounce } from '@/lib/utils';
import { Search, Filter, X, Download } from 'lucide-react';

interface ExpenseFiltersProps {
  filters: ExpenseFilters;
  onFiltersChange: (filters: ExpenseFilters) => void;
  onExport?: () => void;
  totalExpenses: number;
}

export default function ExpenseFiltersComponent({
  filters,
  onFiltersChange,
  onExport,
  totalExpenses,
}: ExpenseFiltersProps) {
  const [searchQuery, setSearchQuery] = useState(filters.searchQuery || '');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const debouncedSearch = debounce((query: string) => {
    onFiltersChange({ ...filters, searchQuery: query });
  }, 300);

  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleFilterChange = (key: keyof ExpenseFilters, value: string) => {
    const newFilters = { ...filters };
    if (value === '') {
      delete newFilters[key];
    } else {
      if (key === 'category') {
        newFilters[key] = value as ExpenseCategory;
      } else {
        newFilters[key] = value;
      }
    }
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    setSearchQuery('');
    onFiltersChange({});
    setIsFilterOpen(false);
  };

  const hasActiveFilters =
    filters.category ||
    filters.startDate ||
    filters.endDate ||
    filters.searchQuery;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search expenses..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
            />
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
              hasActiveFilters
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Filter className="h-4 w-4" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="bg-primary-800 text-white text-xs rounded-full px-2 py-1">
                {Object.keys({ ...filters }).filter(key => filters[key as keyof ExpenseFilters]).length}
              </span>
            )}
          </button>

          {onExport && (
            <button
              onClick={onExport}
              className="flex items-center space-x-2 px-3 py-2 text-sm font-medium bg-success-600 text-white rounded-lg hover:bg-success-700 transition-colors duration-200"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Panel */}
      {isFilterOpen && (
        <div className="border-t pt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="category-filter" className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                id="category-filter"
                value={filters.category || ''}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="input-field"
              >
                <option value="">All Categories</option>
                {EXPENSE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 mb-2">
                From Date
              </label>
              <input
                type="date"
                id="start-date"
                value={filters.startDate || ''}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                className="input-field"
                max={filters.endDate || formatDateInput(new Date())}
              />
            </div>

            <div>
              <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 mb-2">
                To Date
              </label>
              <input
                type="date"
                id="end-date"
                value={filters.endDate || ''}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                className="input-field"
                min={filters.startDate || ''}
                max={formatDateInput(new Date())}
              />
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <div className="text-sm text-gray-600">
              Showing {totalExpenses} expense{totalExpenses !== 1 ? 's' : ''}
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                <X className="h-4 w-4" />
                <span>Clear filters</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}