'use client';

import { useState, useEffect } from 'react';
import { useExpenses } from '@/hooks/use-expenses';
import MainLayout from '@/components/layout/main-layout';
import { CloudExportEngine } from '@/lib/cloud-export-engine';
import { ExportWorkspace, CloudIntegration, ExportJob, CloudExportTemplate } from '@/types/cloud-export';
import {
  Cloud,
  Zap,
  Users,
  BarChart3,
  Settings,
  Plus,
  ChevronRight,
  Sparkles,
  Clock,
  Share2,
  Calendar,
  Download,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Wifi,
  WifiOff,
  Crown,
  TrendingUp,
  Eye,
  MousePointerClick,
} from 'lucide-react';

export default function ExportCenter() {
  const { expenses } = useExpenses();
  const [workspace, setWorkspace] = useState<ExportWorkspace | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'templates' | 'integrations' | 'history' | 'analytics'>('overview');
  const [isLoading, setIsLoading] = useState(true);

  const cloudEngine = CloudExportEngine.getInstance();

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setWorkspace(cloudEngine.getWorkspace());
      setIsLoading(false);
    }, 800);
  }, []);

  if (isLoading || !workspace) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary-600 border-t-transparent mx-auto mb-4" />
            <p className="text-gray-600">Loading Export Center...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  const connectedIntegrations = workspace.integrations.filter(i => i.isConnected);
  const recentExports = workspace.recentExports.slice(0, 5);

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                  <Cloud className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">Export Center</h1>
                  <p className="text-blue-100 text-lg max-w-2xl">
                    Your cloud-connected data hub. Export, share, and sync your expense data across all your favorite tools.
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white min-w-[200px]">
                <div className="flex items-center space-x-2 mb-2">
                  <Crown className="h-5 w-5 text-amber-300" />
                  <span className="font-medium">{workspace.subscription.plan.toUpperCase()} Plan</span>
                </div>
                <div className="text-2xl font-bold">{workspace.subscription.exportsUsed}/{workspace.subscription.exportLimit}</div>
                <div className="text-blue-100 text-sm">Exports this month</div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white">
                <div className="flex items-center space-x-3">
                  <Zap className="h-8 w-8 text-amber-300" />
                  <div>
                    <div className="text-2xl font-bold">{connectedIntegrations.length}</div>
                    <div className="text-blue-100 text-sm">Connected Apps</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white">
                <div className="flex items-center space-x-3">
                  <Download className="h-8 w-8 text-green-300" />
                  <div>
                    <div className="text-2xl font-bold">{recentExports.length}</div>
                    <div className="text-blue-100 text-sm">Recent Exports</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white">
                <div className="flex items-center space-x-3">
                  <Users className="h-8 w-8 text-pink-300" />
                  <div>
                    <div className="text-2xl font-bold">{workspace.members.length}</div>
                    <div className="text-blue-100 text-sm">Team Members</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white">
                <div className="flex items-center space-x-3">
                  <Sparkles className="h-8 w-8 text-purple-300" />
                  <div>
                    <div className="text-2xl font-bold">{workspace.templates.length}</div>
                    <div className="text-blue-100 text-sm">Export Templates</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-8 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'templates', label: 'Templates', icon: Sparkles },
                { id: 'integrations', label: 'Integrations', icon: Zap },
                { id: 'history', label: 'Export History', icon: Clock },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-4 py-4 border-b-2 font-medium transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 rounded-lg p-3 group-hover:bg-blue-200 transition-colors">
                      <Zap className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">Quick Export</h3>
                      <p className="text-gray-600 text-sm mb-3">Export your data instantly using popular templates</p>
                      <button className="text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors">
                        Start Export →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 rounded-lg p-3 group-hover:bg-green-200 transition-colors">
                      <Calendar className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">Schedule Export</h3>
                      <p className="text-gray-600 text-sm mb-3">Set up recurring exports to run automatically</p>
                      <button className="text-green-600 font-medium text-sm hover:text-green-700 transition-colors">
                        Schedule Now →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="flex items-start space-x-4">
                    <div className="bg-purple-100 rounded-lg p-3 group-hover:bg-purple-200 transition-colors">
                      <Share2 className="h-6 w-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">Share & Collaborate</h3>
                      <p className="text-gray-600 text-sm mb-3">Create shareable links and invite team members</p>
                      <button className="text-purple-600 font-medium text-sm hover:text-purple-700 transition-colors">
                        Share Data →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity & Connected Apps */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Exports */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Recent Exports</h3>
                      <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
                        View All
                      </button>
                    </div>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {recentExports.map((exportJob) => (
                      <div key={exportJob.id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${
                              exportJob.status === 'completed' ? 'bg-green-500' :
                              exportJob.status === 'failed' ? 'bg-red-500' : 'bg-yellow-500'
                            }`} />
                            <div>
                              <p className="font-medium text-gray-900">{exportJob.name}</p>
                              <p className="text-sm text-gray-600">{exportJob.recordCount} records</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">{new Date(exportJob.createdAt).toLocaleDateString()}</p>
                            {exportJob.shareable && (
                              <div className="flex items-center space-x-1 text-xs text-blue-600 mt-1">
                                <Eye className="h-3 w-3" />
                                <span>{exportJob.analytics?.views} views</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connected Integrations */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Connected Apps</h3>
                      <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
                        Manage
                      </button>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    {connectedIntegrations.map((integration) => (
                      <div key={integration.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div
                            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-medium"
                            style={{ backgroundColor: integration.color }}
                          >
                            {integration.icon}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{integration.name}</p>
                            <p className="text-sm text-gray-600">
                              Last sync: {integration.lastSync ? new Date(integration.lastSync).toLocaleString() : 'Never'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Wifi className="h-4 w-4 text-green-500" />
                          <span className="text-sm text-green-600 font-medium">Connected</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Export Templates</h2>
                  <p className="text-gray-600 mt-1">Pre-configured export formats for different use cases</p>
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  <Plus className="h-4 w-4 inline mr-2" />
                  Create Template
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workspace.templates.map((template) => (
                  <div key={template.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="text-3xl">{template.icon}</div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{template.name}</h3>
                          <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full mt-1">
                            {template.category}
                          </span>
                        </div>
                      </div>
                      {template.isPopular && (
                        <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full font-medium">
                          Popular
                        </span>
                      )}
                    </div>

                    <p className="text-gray-600 text-sm mb-4">{template.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <MousePointerClick className="h-3 w-3" />
                        <span>{template.useCount?.toLocaleString()} uses</span>
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors group-hover:bg-blue-700">
                        Use Template
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Other tabs would be implemented similarly... */}
          {activeTab !== 'overview' && activeTab !== 'templates' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Sparkles className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Coming Soon
              </h3>
              <p className="text-gray-600">
                This powerful feature is being crafted with care. Stay tuned for amazing cloud capabilities!
              </p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}