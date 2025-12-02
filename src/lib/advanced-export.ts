import { Expense, ExpenseCategory } from '@/types/expense';
import { ExportOptions, ExportPreview, ExportProgress, ExportMetadata, ExportFilters } from '@/types/export';
import { formatCurrency, formatDate } from '@/lib/utils';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export class AdvancedExportEngine {
  private static instance: AdvancedExportEngine;
  private progressCallback?: (progress: ExportProgress) => void;

  static getInstance(): AdvancedExportEngine {
    if (!this.instance) {
      this.instance = new AdvancedExportEngine();
    }
    return this.instance;
  }

  setProgressCallback(callback: (progress: ExportProgress) => void) {
    this.progressCallback = callback;
  }

  private updateProgress(progress: Partial<ExportProgress>) {
    if (this.progressCallback) {
      this.progressCallback(progress as ExportProgress);
    }
  }

  filterExpenses(expenses: Expense[], filters: ExportFilters): Expense[] {
    let filtered = [...expenses];

    if (filters.startDate) {
      filtered = filtered.filter(expense => expense.date >= filters.startDate!);
    }

    if (filters.endDate) {
      filtered = filtered.filter(expense => expense.date <= filters.endDate!);
    }

    if (filters.categories && filters.categories.length > 0) {
      filtered = filtered.filter(expense => filters.categories!.includes(expense.category));
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(expense =>
        expense.description.toLowerCase().includes(query) ||
        expense.category.toLowerCase().includes(query)
      );
    }

    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  generatePreview(expenses: Expense[], filters: ExportFilters): ExportPreview {
    const filteredData = this.filterExpenses(expenses, filters);
    const totalAmount = filteredData.reduce((sum, expense) => sum + expense.amount, 0);

    const dates = filteredData.map(e => e.date).sort();
    const categorySet = new Set(filteredData.map(e => e.category));
    const uniqueCategories = Array.from(categorySet) as ExpenseCategory[];

    return {
      data: filteredData.slice(0, 10), // Preview first 10 records
      totalRecords: filteredData.length,
      totalAmount,
      dateRange: {
        start: dates[0] || null,
        end: dates[dates.length - 1] || null,
      },
      categories: uniqueCategories,
    };
  }

  async exportData(expenses: Expense[], options: ExportOptions): Promise<void> {
    try {
      this.updateProgress({
        stage: 'preparing',
        progress: 0,
        message: 'Preparing export...',
      });

      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate preparation

      this.updateProgress({
        stage: 'filtering',
        progress: 20,
        message: 'Filtering data...',
      });

      const filteredData = this.filterExpenses(expenses, options.filters);

      this.updateProgress({
        stage: 'generating',
        progress: 50,
        message: `Generating ${options.format.toUpperCase()} file...`,
      });

      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate processing

      let content: string | Blob;
      let mimeType: string;

      switch (options.format) {
        case 'csv':
          content = this.generateCSV(filteredData, options);
          mimeType = 'text/csv';
          break;
        case 'json':
          content = this.generateJSON(filteredData, options);
          mimeType = 'application/json';
          break;
        case 'pdf':
          content = await this.generatePDF(filteredData, options);
          mimeType = 'application/pdf';
          break;
        default:
          throw new Error(`Unsupported export format: ${options.format}`);
      }

      this.updateProgress({
        stage: 'downloading',
        progress: 90,
        message: 'Preparing download...',
      });

      this.downloadFile(content, options.filename, mimeType);

      this.updateProgress({
        stage: 'complete',
        progress: 100,
        message: 'Export completed successfully!',
      });

    } catch (error) {
      this.updateProgress({
        stage: 'error',
        progress: 0,
        message: 'Export failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      throw error;
    }
  }

  private generateCSV(expenses: Expense[], options: ExportOptions): string {
    const headers = ['Date', 'Category', 'Description', 'Amount'];
    const rows = expenses.map(expense => [
      expense.date,
      expense.category,
      `"${expense.description.replace(/"/g, '""')}"`,
      expense.amount.toString()
    ]);

    let csvContent = '';

    if (options.includeMetadata) {
      const metadata = this.generateMetadata(expenses, options);
      csvContent += `# Export Metadata\n`;
      csvContent += `# Exported at: ${metadata.exportedAt}\n`;
      csvContent += `# Total records: ${metadata.totalRecords}\n`;
      csvContent += `# Generated with: ${metadata.generatedWith}\n`;
      csvContent += `\n`;
    }

    if (options.includeHeaders !== false) {
      csvContent += headers.join(',') + '\n';
    }

    csvContent += rows.map(row => row.join(',')).join('\n');

    return csvContent;
  }

  private generateJSON(expenses: Expense[], options: ExportOptions): string {
    const data = {
      expenses: expenses.map(expense => ({
        id: expense.id,
        date: expense.date,
        category: expense.category,
        description: expense.description,
        amount: expense.amount,
        createdAt: expense.createdAt,
        updatedAt: expense.updatedAt,
      })),
      summary: {
        totalRecords: expenses.length,
        totalAmount: expenses.reduce((sum, e) => sum + e.amount, 0),
        dateRange: {
          start: expenses.length > 0 ? Math.min(...expenses.map(e => new Date(e.date).getTime())) : null,
          end: expenses.length > 0 ? Math.max(...expenses.map(e => new Date(e.date).getTime())) : null,
        },
      },
    };

    if (options.includeMetadata) {
      (data as any).metadata = this.generateMetadata(expenses, options);
    }

    return JSON.stringify(data, null, 2);
  }

  private async generatePDF(expenses: Expense[], options: ExportOptions): Promise<Blob> {
    const pdf = new jsPDF();

    // Title
    pdf.setFontSize(20);
    pdf.text('Expense Report', 20, 20);

    // Metadata
    pdf.setFontSize(10);
    const metadata = this.generateMetadata(expenses, options);
    pdf.text(`Generated: ${formatDate(metadata.exportedAt)}`, 20, 35);
    pdf.text(`Total Records: ${metadata.totalRecords}`, 20, 42);
    pdf.text(`Total Amount: ${formatCurrency(expenses.reduce((sum, e) => sum + e.amount, 0))}`, 20, 49);

    // Table
    const tableData = expenses.map(expense => [
      formatDate(expense.date),
      expense.category,
      expense.description,
      formatCurrency(expense.amount),
    ]);

    autoTable(pdf, {
      head: [['Date', 'Category', 'Description', 'Amount']],
      body: tableData,
      startY: 60,
      theme: 'striped',
      styles: {
        fontSize: 9,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [14, 165, 233], // primary-500 color
        textColor: 255,
      },
    });

    return pdf.output('blob');
  }

  private generateMetadata(expenses: Expense[], options: ExportOptions): ExportMetadata {
    return {
      exportedAt: new Date().toISOString(),
      exportedBy: 'User',
      version: '2.0.0',
      totalRecords: expenses.length,
      filters: options.filters,
      generatedWith: 'expense-tracker-ai',
    };
  }

  private downloadFile(content: string | Blob, filename: string, mimeType: string): void {
    const blob = typeof content === 'string'
      ? new Blob([content], { type: mimeType })
      : content;

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  generateFilename(format: string, filters: ExportFilters): string {
    const date = new Date().toISOString().split('T')[0];
    const base = 'expenses-export';

    let suffix = '';
    if (filters.categories && filters.categories.length > 0) {
      suffix += `-${filters.categories.join('-').toLowerCase()}`;
    }
    if (filters.startDate || filters.endDate) {
      const start = filters.startDate || 'start';
      const end = filters.endDate || 'end';
      suffix += `-${start}-to-${end}`;
    }

    return `${base}${suffix}-${date}.${format}`;
  }
}