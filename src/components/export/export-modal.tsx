'use client';

import { useState, useEffect, useRef } from 'react';
import { Expense } from '@/types/expense';
import { ExportOptions, ExportFilters, ExportFormat, ExportPreview, ExportProgress } from '@/types/export';
import { AdvancedExportEngine } from '@/lib/advanced-export';
import { EXPENSE_CATEGORIES } from '@/lib/constants';
import { formatDateInput } from '@/lib/utils';
import {
  X,
  Download,
  Filter,
  Eye,
  Settings,
  FileText,
  Database,
  FileImage,
  Calendar,
  Tag,
  Search,
  AlertCircle,
  CheckCircle,
  Loader,
} from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

export default function ExportModal({ isOpen, onClose, expenses }: ExportModalProps) {
  const [activeTab, setActiveTab] = useState<'filters' | 'preview' | 'export'>('filters');
  const [filters, setFilters] = useState<ExportFilters>({});
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: 'csv',
    filename: '',
    filters: {},
    includeHeaders: true,
    includeMetadata: true,
  });
  const [preview, setPreview] = useState<ExportPreview | null>(null);
  const [progress, setProgress] = useState<ExportProgress | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const exportEngine = AdvancedExportEngine.getInstance();

  useEffect(() => {
    if (isOpen) {
      generatePreview();
      generateDefaultFilename();
    } else {
      resetModal();
    }
  }, [isOpen, filters]);

  useEffect(() => {
    setExportOptions(prev => ({ ...prev, filters }));
  }, [filters]);

  const resetModal = () => {
    setActiveTab('filters');
    setFilters({});
    setPreview(null);
    setProgress(null);
    setIsExporting(false);
  };

  const generatePreview = () => {
    const previewData = exportEngine.generatePreview(expenses, filters);
    setPreview(previewData);
  };

  const generateDefaultFilename = () => {
    const filename = exportEngine.generateFilename(exportOptions.format, filters);
    setExportOptions(prev => ({ ...prev, filename }));
  };

  const handleFilterChange = (key: keyof ExportFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleFormatChange = (format: ExportFormat) => {
    setExportOptions(prev => {
      const newOptions = { ...prev, format };
      newOptions.filename = exportEngine.generateFilename(format, filters);
      return newOptions;
    });
  };

  const handleExport = async () => {
    if (!preview) return;

    setIsExporting(true);
    setActiveTab('export');

    exportEngine.setProgressCallback(setProgress);

    try {
      await exportEngine.exportData(expenses, exportOptions);
      setTimeout(() => {
        setIsExporting(false);
        onClose();
      }, 2000);
    } catch (error) {
      setIsExporting(false);
    }
  };

  const formatButtons = [
    { format: 'csv' as ExportFormat, label: 'CSV', icon: FileText, description: 'Comma-separated values' },
    { format: 'json' as ExportFormat, label: 'JSON', icon: Database, description: 'JavaScript object notation' },
    { format: 'pdf' as ExportFormat, label: 'PDF', icon: FileImage, description: 'Portable document format' },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div
        ref={modalRef}
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Advanced Data Export</h2>
            <p className="text-gray-600 mt-1">Export your expense data with custom filtering and formatting options</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'filters', label: 'Filters', icon: Filter },
            { id: 'preview', label: 'Preview', icon: Eye },
            { id: 'export', label: 'Export', icon: Download },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {/* Filters Tab */}
          {activeTab === 'filters' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date Range */}
                <div className="space-y-4">
                  <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                    <Calendar className="h-5 w-5" />
                    <span>Date Range</span>
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                      <input
                        type="date"
                        value={filters.startDate || ''}
                        onChange={(e) => handleFilterChange('startDate', e.target.value)}
                        className="input-field"
                        max={formatDateInput(new Date())}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                      <input
                        type="date"
                        value={filters.endDate || ''}
                        onChange={(e) => handleFilterChange('endDate', e.target.value)}
                        className="input-field"
                        min={filters.startDate || ''}
                        max={formatDateInput(new Date())}
                      />
                    </div>
                  </div>
                </div>

                {/* Categories */}
                <div className="space-y-4">
                  <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                    <Tag className="h-5 w-5" />
                    <span>Categories</span>
                  </h3>

                  <div className="grid grid-cols-2 gap-2">
                    {EXPENSE_CATEGORIES.map((category) => (
                      <label key={category} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={filters.categories?.includes(category) || false}
                          onChange={(e) => {
                            const categories = filters.categories || [];
                            if (e.target.checked) {
                              handleFilterChange('categories', [...categories, category]);
                            } else {
                              handleFilterChange('categories', categories.filter(c => c !== category));
                            }
                          }}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-700">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Search */}
              <div className="space-y-4">
                <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                  <Search className="h-5 w-5" />
                  <span>Search</span>
                </h3>

                <input
                  type="text"
                  placeholder="Search in descriptions..."
                  value={filters.searchQuery || ''}
                  onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
                  className="input-field"
                />
              </div>

              {/* Preview Summary */}
              {preview && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">Filter Results</h4>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Records:</span>
                      <span className="ml-2 font-semibold">{preview.totalRecords}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Total Amount:</span>
                      <span className="ml-2 font-semibold">${preview.totalAmount.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Categories:</span>
                      <span className="ml-2 font-semibold">{preview.categories.length}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Preview Tab */}
          {activeTab === 'preview' && preview && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Data Preview</h3>
                <span className="text-sm text-gray-600">
                  Showing {Math.min(10, preview.totalRecords)} of {preview.totalRecords} records
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {preview.data.map((expense) => (
                      <tr key={expense.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">{expense.date}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{expense.category}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{expense.description}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 text-right">${expense.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {preview.totalRecords > 10 && (
                <p className="text-sm text-gray-600 text-center">
                  ... and {preview.totalRecords - 10} more records
                </p>
              )}
            </div>
          )}

          {/* Export Tab */}
          {activeTab === 'export' && (
            <div className="space-y-6">
              {/* Format Selection */}
              <div className="space-y-4">
                <h3 className="flex items-center space-x-2 text-lg font-semibold text-gray-900">
                  <Settings className="h-5 w-5" />
                  <span>Export Format</span>
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {formatButtons.map(({ format, label, icon: Icon, description }) => (
                    <button
                      key={format}
                      onClick={() => handleFormatChange(format)}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        exportOptions.format === format
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="h-8 w-8 mx-auto mb-2" />
                      <div className="font-medium">{label}</div>
                      <div className="text-xs text-gray-600 mt-1">{description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Filename */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">File Name</h3>
                <input
                  type="text"
                  value={exportOptions.filename}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, filename: e.target.value }))}
                  className="input-field"
                  placeholder="Enter filename..."
                />
              </div>

              {/* Export Options */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Options</h3>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={exportOptions.includeHeaders}
                      onChange={(e) => setExportOptions(prev => ({ ...prev, includeHeaders: e.target.checked }))}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-gray-700">Include column headers</span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={exportOptions.includeMetadata}
                      onChange={(e) => setExportOptions(prev => ({ ...prev, includeMetadata: e.target.checked }))}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-gray-700">Include export metadata</span>
                  </label>
                </div>
              </div>

              {/* Progress */}
              {progress && (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      {progress.stage === 'complete' ? (
                        <CheckCircle className="h-5 w-5 text-success-600" />
                      ) : progress.stage === 'error' ? (
                        <AlertCircle className="h-5 w-5 text-red-600" />
                      ) : (
                        <Loader className="h-5 w-5 text-primary-600 animate-spin" />
                      )}
                      <span className="font-medium text-gray-900">{progress.message}</span>
                    </div>
                    {progress.stage !== 'complete' && progress.stage !== 'error' && (
                      <div className="mt-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress.progress}%` }}
                          />
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{progress.progress}% complete</p>
                      </div>
                    )}
                    {progress.error && (
                      <p className="text-sm text-red-600 mt-2">{progress.error}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            {preview && `${preview.totalRecords} records ready for export`}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="btn-secondary"
              disabled={isExporting}
            >
              Cancel
            </button>

            {activeTab !== 'export' && (
              <button
                onClick={() => setActiveTab(activeTab === 'filters' ? 'preview' : 'export')}
                className="btn-primary"
              >
                Next
              </button>
            )}

            {activeTab === 'export' && (
              <button
                onClick={handleExport}
                disabled={isExporting || !preview || preview.totalRecords === 0}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="h-4 w-4 mr-2" />
                {isExporting ? 'Exporting...' : 'Export Data'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}