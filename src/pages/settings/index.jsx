import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import AccountSettings from './components/AccountSettings';
import AutomationSettings from './components/AutomationSettings';
import NotificationSettings from './components/NotificationSettings';
import FileManagementSettings from './components/FileManagementSettings';
import AISettings from './components/AISettings';
import SecuritySettings from './components/SecuritySettings';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('account');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    {
      id: 'account',
      label: 'Account',
      icon: 'User',
      description: 'Portal credentials and connection settings'
    },
    {
      id: 'automation',
      label: 'Automation',
      icon: 'Bot',
      description: 'Assignment scanning and processing options'
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: 'Bell',
      description: 'Alerts and reminder preferences'
    },
    {
      id: 'files',
      label: 'File Management',
      icon: 'FolderOpen',
      description: 'Download and organization settings'
    },
    {
      id: 'ai',
      label: 'AI Settings',
      icon: 'Brain',
      description: 'Solution generation preferences'
    },
    {
      id: 'security',
      label: 'Security',
      icon: 'Shield',
      description: 'Privacy and security options'
    }
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return <AccountSettings />;
      case 'automation':
        return <AutomationSettings />;
      case 'notifications':
        return <NotificationSettings />;
      case 'files':
        return <FileManagementSettings />;
      case 'ai':
        return <AISettings />;
      case 'security':
        return <SecuritySettings />;
      default:
        return <AccountSettings />;
    }
  };

  const getCurrentTab = () => {
    return tabs?.find(tab => tab?.id === activeTab);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Settings" size={20} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Settings</h1>
                <p className="text-muted-foreground">Configure your EduAssist Pro preferences and system settings</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-4 sticky top-24">
                <nav className="space-y-1">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => handleTabChange(tab?.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-smooth ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon name={tab?.icon} size={18} />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium">{tab?.label}</div>
                        <div className={`text-xs mt-0.5 ${
                          activeTab === tab?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                        }`}>
                          {tab?.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Mobile Tab Selector */}
            <div className="lg:hidden col-span-1">
              <div className="bg-card border border-border rounded-lg p-4 mb-6">
                <Button
                  variant="outline"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="w-full justify-between"
                  iconName={isMobileMenuOpen ? "ChevronUp" : "ChevronDown"}
                  iconPosition="right"
                >
                  <div className="flex items-center space-x-2">
                    <Icon name={getCurrentTab()?.icon} size={16} />
                    <span>{getCurrentTab()?.label}</span>
                  </div>
                </Button>

                {isMobileMenuOpen && (
                  <div className="mt-4 space-y-1">
                    {tabs?.map((tab) => (
                      <button
                        key={tab?.id}
                        onClick={() => handleTabChange(tab?.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-smooth ${
                          activeTab === tab?.id
                            ? 'bg-primary text-primary-foreground'
                            : 'text-foreground hover:bg-muted'
                        }`}
                      >
                        <Icon name={tab?.icon} size={16} />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium">{tab?.label}</div>
                          <div className={`text-xs mt-0.5 ${
                            activeTab === tab?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                          }`}>
                            {tab?.description}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-3">
              <div className="bg-card border border-border rounded-lg">
                {/* Content Header */}
                <div className="px-6 py-4 border-b border-border">
                  <div className="flex items-center space-x-3">
                    <Icon name={getCurrentTab()?.icon} size={20} className="text-primary" />
                    <div>
                      <h2 className="text-lg font-semibold text-foreground">{getCurrentTab()?.label}</h2>
                      <p className="text-sm text-muted-foreground">{getCurrentTab()?.description}</p>
                    </div>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6">
                  {renderTabContent()}
                </div>
              </div>
            </div>
          </div>

          {/* System Status Footer */}
          <div className="mt-8 bg-card border border-border rounded-lg p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-foreground">System Status: Operational</span>
                </div>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">Version 2.1.0</span>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>Last updated: {new Date()?.toLocaleDateString()}</span>
                <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
                  Check Updates
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;