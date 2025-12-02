import { Expense, ExpenseCategory } from './expense';

export type ExportFormat = 'csv' | 'json' | 'pdf';

export interface ExportFilters {
  startDate?: string;
  endDate?: string;
  categories?: ExpenseCategory[];
  searchQuery?: string;
}

export interface ExportOptions {
  format: ExportFormat;
  filename: string;
  filters: ExportFilters;
  includeHeaders?: boolean;
  includeMetadata?: boolean;
}

export interface ExportPreview {
  data: Expense[];
  totalRecords: number;
  totalAmount: number;
  dateRange: {
    start: string | null;
    end: string | null;
  };
  categories: ExpenseCategory[];
}

export interface ExportProgress {
  stage: 'preparing' | 'filtering' | 'generating' | 'downloading' | 'complete' | 'error';
  progress: number; // 0-100
  message: string;
  error?: string;
}

export interface ExportSettings {
  defaultFormat: ExportFormat;
  defaultFilename: string;
  includeMetadata: boolean;
  autoDownload: boolean;
}

export interface ExportMetadata {
  exportedAt: string;
  exportedBy: string;
  version: string;
  totalRecords: number;
  filters: ExportFilters;
  generatedWith: 'expense-tracker-ai';
}