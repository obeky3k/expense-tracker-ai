import { Expense } from '@/types/expense';
import {
  CloudExportTemplate,
  CloudIntegration,
  ExportJob,
  ExportSchedule,
  ShareableExport,
  ExportWorkspace,
  ExportAnalytics,
  CloudExportResponse,
  CloudProvider,
  ExportTemplate,
} from '@/types/cloud-export';

export class CloudExportEngine {
  private static instance: CloudExportEngine;
  private workspace: ExportWorkspace;

  static getInstance(): CloudExportEngine {
    if (!this.instance) {
      this.instance = new CloudExportEngine();
    }
    return this.instance;
  }

  constructor() {
    this.workspace = this.initializeWorkspace();
  }

  private initializeWorkspace(): ExportWorkspace {
    return {
      id: 'workspace-1',
      name: 'Personal Expense Tracking',
      description: 'Your personal finance command center',
      members: [
        {
          id: 'user-1',
          name: 'You',
          email: 'user@example.com',
          role: 'owner',
          permissions: ['view', 'comment', 'edit', 'admin'],
          joinedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          lastActive: new Date().toISOString(),
        }
      ],
      integrations: this.getDefaultIntegrations(),
      templates: this.getDefaultTemplates(),
      recentExports: this.getMockRecentExports(),
      subscription: {
        plan: 'pro',
        exportLimit: 100,
        exportsUsed: 23,
        resetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        features: ['Unlimited Templates', 'Advanced Analytics', 'Team Collaboration', 'Priority Support']
      }
    };
  }

  private getDefaultTemplates(): CloudExportTemplate[] {
    return [
      {
        id: 'tax-report-2024',
        name: 'Tax Report 2024',
        description: 'IRS-ready expense report with all deductible categories',
        type: 'tax-report',
        icon: '📋',
        category: 'tax',
        fields: ['date', 'category', 'description', 'amount', 'receipt_status'],
        filters: {
          categories: ['Bills', 'Other'],
          dateRange: 'year-to-date'
        },
        formatting: {
          includeCharts: true,
          includeSummary: true,
          groupBy: 'category',
          sortBy: 'date'
        },
        isPopular: true,
        useCount: 1247
      },
      {
        id: 'monthly-summary',
        name: 'Monthly Summary',
        description: 'Clean overview of your monthly spending patterns',
        type: 'monthly-summary',
        icon: '📊',
        category: 'personal',
        fields: ['date', 'category', 'amount'],
        filters: {
          dateRange: 'last-month'
        },
        formatting: {
          includeCharts: true,
          includeSummary: true,
          groupBy: 'category',
          sortBy: 'amount'
        },
        isPopular: true,
        useCount: 892
      },
      {
        id: 'business-expense',
        name: 'Business Expense Report',
        description: 'Professional report for business reimbursements',
        type: 'business-report',
        icon: '💼',
        category: 'business',
        fields: ['date', 'category', 'description', 'amount', 'location'],
        formatting: {
          includeCharts: false,
          includeSummary: true,
          groupBy: 'date',
          sortBy: 'date'
        },
        useCount: 445
      },
      {
        id: 'category-deep-dive',
        name: 'Category Deep Dive',
        description: 'Detailed analysis of spending by category with trends',
        type: 'category-analysis',
        icon: '🔍',
        category: 'analysis',
        fields: ['date', 'category', 'description', 'amount'],
        formatting: {
          includeCharts: true,
          includeSummary: true,
          groupBy: 'category',
          sortBy: 'amount'
        },
        useCount: 156
      }
    ];
  }

  private getDefaultIntegrations(): CloudIntegration[] {
    return [
      {
        id: 'google-sheets',
        provider: 'google-sheets',
        name: 'Google Sheets',
        icon: '📊',
        color: '#34A853',
        isConnected: true,
        connectionDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        lastSync: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        capabilities: {
          canExport: true,
          canSchedule: true,
          canShare: true,
          canNotify: false
        },
        settings: {
          defaultFolder: 'Expense Reports'
        }
      },
      {
        id: 'dropbox',
        provider: 'dropbox',
        name: 'Dropbox',
        icon: '📦',
        color: '#0061FF',
        isConnected: true,
        connectionDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        lastSync: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        capabilities: {
          canExport: true,
          canSchedule: true,
          canShare: true,
          canNotify: false
        },
        settings: {
          defaultFolder: '/Expenses'
        }
      },
      {
        id: 'email',
        provider: 'email',
        name: 'Email',
        icon: '✉️',
        color: '#6B7280',
        isConnected: true,
        connectionDate: new Date().toISOString(),
        capabilities: {
          canExport: true,
          canSchedule: true,
          canShare: false,
          canNotify: true
        },
        settings: {
          emailSubjectTemplate: 'Your Expense Report - {date}'
        }
      },
      {
        id: 'onedrive',
        provider: 'onedrive',
        name: 'OneDrive',
        icon: '☁️',
        color: '#0078D4',
        isConnected: false,
        capabilities: {
          canExport: true,
          canSchedule: true,
          canShare: true,
          canNotify: false
        }
      },
      {
        id: 'slack',
        provider: 'slack',
        name: 'Slack',
        icon: '💬',
        color: '#4A154B',
        isConnected: false,
        capabilities: {
          canExport: false,
          canSchedule: false,
          canShare: false,
          canNotify: true
        }
      }
    ];
  }

  private getMockRecentExports(): ExportJob[] {
    const now = Date.now();
    return [
      {
        id: 'export-1',
        name: 'November Expense Summary',
        template: 'monthly-summary',
        destination: ['google-sheets', 'email'],
        status: 'completed',
        progress: 100,
        createdAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(now - 2 * 24 * 60 * 60 * 1000 + 45 * 1000).toISOString(),
        createdBy: 'You',
        recordCount: 47,
        fileSize: 2.3,
        shareable: {
          isPublic: true,
          link: 'https://expensetrack.ai/share/abc123',
          qrCode: 'data:image/svg+xml;base64,mockqrcode',
          expiresAt: new Date(now + 30 * 24 * 60 * 60 * 1000).toISOString(),
          password: false
        },
        analytics: {
          views: 12,
          downloads: 3,
          lastViewed: new Date(now - 5 * 60 * 60 * 1000).toISOString()
        }
      },
      {
        id: 'export-2',
        name: 'Q4 Tax Report',
        template: 'tax-report',
        destination: ['dropbox'],
        status: 'completed',
        progress: 100,
        createdAt: new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString(),
        completedAt: new Date(now - 7 * 24 * 60 * 60 * 1000 + 12 * 1000).toISOString(),
        createdBy: 'You',
        recordCount: 156,
        fileSize: 8.7,
        analytics: {
          views: 5,
          downloads: 2
        }
      }
    ];
  }

  async exportWithTemplate(
    expenses: Expense[],
    templateId: string,
    destinations: CloudProvider[],
    customOptions?: any
  ): Promise<CloudExportResponse> {
    const template = this.workspace.templates.find(t => t.id === templateId);
    if (!template) {
      return { success: false, error: 'Template not found' };
    }

    // Simulate processing time
    const estimatedTime = Math.floor(Math.random() * 30) + 15; // 15-45 seconds
    const queuePosition = Math.floor(Math.random() * 5) + 1;

    const job: ExportJob = {
      id: `export-${Date.now()}`,
      name: `${template.name} - ${new Date().toLocaleDateString()}`,
      template: template.type,
      destination: destinations,
      status: 'pending',
      progress: 0,
      createdAt: new Date().toISOString(),
      createdBy: 'You',
      recordCount: expenses.length
    };

    // Add to recent exports
    this.workspace.recentExports.unshift(job);
    if (this.workspace.recentExports.length > 10) {
      this.workspace.recentExports.pop();
    }

    return {
      success: true,
      job,
      estimatedTime,
      queuePosition
    };
  }

  async createShareableLink(exportId: string, options: {
    isPublic: boolean;
    password?: string;
    expiresIn?: number; // days
  }): Promise<ShareableExport> {
    const linkId = Math.random().toString(36).substring(2, 15);
    const expiresAt = options.expiresIn
      ? new Date(Date.now() + options.expiresIn * 24 * 60 * 60 * 1000).toISOString()
      : undefined;

    return {
      id: linkId,
      title: 'Shared Expense Report',
      link: `https://expensetrack.ai/share/${linkId}`,
      qrCode: `data:image/svg+xml;base64,mock-qr-code-${linkId}`,
      isPublic: options.isPublic,
      password: options.password,
      expiresAt,
      createdAt: new Date().toISOString(),
      analytics: {
        views: 0,
        uniqueVisitors: 0,
        downloads: 0,
        topReferrers: []
      },
      permissions: {
        canDownload: true,
        canView: true,
        canComment: false
      }
    };
  }

  getWorkspace(): ExportWorkspace {
    return this.workspace;
  }

  getAnalytics(): ExportAnalytics {
    return {
      totalExports: 45,
      exportsByFormat: {
        'Google Sheets': 18,
        'PDF': 12,
        'Email': 15
      },
      exportsByDestination: {
        'google-sheets': 18,
        'email': 15,
        'dropbox': 12,
        'onedrive': 0,
        'slack': 0,
        'notion': 0
      },
      mostUsedTemplates: [
        { template: 'monthly-summary', count: 15 },
        { template: 'tax-report', count: 12 },
        { template: 'business-report', count: 8 }
      ],
      peakExportTimes: [
        { hour: 9, count: 8 },
        { hour: 17, count: 12 },
        { hour: 20, count: 6 }
      ],
      averageFileSize: 4.2,
      totalDataExported: 189.6,
      sharingStats: {
        totalShares: 8,
        totalViews: 34,
        averageViewsPerShare: 4.25
      },
      teamActivity: {
        mostActive: 'You',
        exportsPerMember: {
          'You': 45
        }
      }
    };
  }

  async connectIntegration(provider: CloudProvider): Promise<boolean> {
    const integration = this.workspace.integrations.find(i => i.provider === provider);
    if (integration) {
      integration.isConnected = true;
      integration.connectionDate = new Date().toISOString();
      return true;
    }
    return false;
  }

  async disconnectIntegration(provider: CloudProvider): Promise<boolean> {
    const integration = this.workspace.integrations.find(i => i.provider === provider);
    if (integration) {
      integration.isConnected = false;
      integration.connectionDate = undefined;
      integration.lastSync = undefined;
      return true;
    }
    return false;
  }

  async scheduleExport(schedule: Omit<ExportSchedule, 'id' | 'createdAt'>): Promise<ExportSchedule> {
    const newSchedule: ExportSchedule = {
      ...schedule,
      id: `schedule-${Date.now()}`,
      createdAt: new Date().toISOString()
    };

    return newSchedule;
  }
}