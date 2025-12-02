import { Expense, ExpenseCategory } from './expense';

export type CloudProvider = 'google-sheets' | 'dropbox' | 'onedrive' | 'email' | 'slack' | 'notion';
export type ExportTemplate = 'tax-report' | 'monthly-summary' | 'category-analysis' | 'expense-list' | 'business-report' | 'custom';
export type ScheduleFrequency = 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'custom';
export type SharePermission = 'view' | 'comment' | 'edit' | 'admin';

export interface CloudExportTemplate {
  id: string;
  name: string;
  description: string;
  type: ExportTemplate;
  icon: string;
  category: 'personal' | 'business' | 'tax' | 'analysis';
  fields: string[];
  filters?: {
    categories?: ExpenseCategory[];
    dateRange?: 'last-month' | 'last-quarter' | 'year-to-date' | 'custom';
    minAmount?: number;
    maxAmount?: number;
  };
  formatting: {
    includeCharts: boolean;
    includeSummary: boolean;
    groupBy?: 'category' | 'date' | 'amount';
    sortBy?: 'date' | 'amount' | 'category';
  };
  isPopular?: boolean;
  useCount?: number;
}

export interface CloudIntegration {
  id: string;
  provider: CloudProvider;
  name: string;
  icon: string;
  color: string;
  isConnected: boolean;
  connectionDate?: string;
  lastSync?: string;
  capabilities: {
    canExport: boolean;
    canSchedule: boolean;
    canShare: boolean;
    canNotify: boolean;
  };
  settings?: {
    defaultFolder?: string;
    emailSubjectTemplate?: string;
    notificationChannel?: string;
  };
}

export interface ExportJob {
  id: string;
  name: string;
  template: ExportTemplate;
  destination: CloudProvider[];
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'scheduled';
  progress: number;
  createdAt: string;
  completedAt?: string;
  createdBy: string;
  recordCount: number;
  fileSize?: number;
  shareable?: {
    isPublic: boolean;
    link?: string;
    qrCode?: string;
    expiresAt?: string;
    password?: boolean;
  };
  analytics?: {
    views: number;
    downloads: number;
    lastViewed?: string;
  };
  error?: string;
}

export interface ExportSchedule {
  id: string;
  name: string;
  template: ExportTemplate;
  frequency: ScheduleFrequency;
  destinations: CloudProvider[];
  filters: {
    categories?: ExpenseCategory[];
    dateRange: 'last-period' | 'month-to-date' | 'custom';
  };
  nextRun: string;
  lastRun?: string;
  isActive: boolean;
  createdAt: string;
  notifications: {
    email?: string[];
    slack?: string;
    onSuccess: boolean;
    onFailure: boolean;
  };
}

export interface ShareableExport {
  id: string;
  title: string;
  description?: string;
  link: string;
  qrCode: string;
  isPublic: boolean;
  password?: string;
  expiresAt?: string;
  createdAt: string;
  analytics: {
    views: number;
    uniqueVisitors: number;
    downloads: number;
    lastAccessed?: string;
    topReferrers: string[];
  };
  permissions: {
    canDownload: boolean;
    canView: boolean;
    canComment: boolean;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'owner' | 'admin' | 'editor' | 'viewer';
  permissions: SharePermission[];
  joinedAt: string;
  lastActive: string;
}

export interface ExportWorkspace {
  id: string;
  name: string;
  description?: string;
  members: TeamMember[];
  integrations: CloudIntegration[];
  templates: CloudExportTemplate[];
  recentExports: ExportJob[];
  subscription: {
    plan: 'free' | 'pro' | 'enterprise';
    exportLimit: number;
    exportsUsed: number;
    resetDate: string;
    features: string[];
  };
}

export interface ExportAnalytics {
  totalExports: number;
  exportsByFormat: Record<string, number>;
  exportsByDestination: Record<CloudProvider, number>;
  mostUsedTemplates: { template: ExportTemplate; count: number }[];
  peakExportTimes: { hour: number; count: number }[];
  averageFileSize: number;
  totalDataExported: number; // in MB
  sharingStats: {
    totalShares: number;
    totalViews: number;
    averageViewsPerShare: number;
  };
  teamActivity: {
    mostActive: string;
    exportsPerMember: Record<string, number>;
  };
}

export interface CloudExportResponse {
  success: boolean;
  job?: ExportJob;
  error?: string;
  estimatedTime?: number;
  queuePosition?: number;
}