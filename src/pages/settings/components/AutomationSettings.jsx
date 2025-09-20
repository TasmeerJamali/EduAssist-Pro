import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AutomationSettings = () => {
  const [settings, setSettings] = useState({
    scanFrequency: '15',
    autoDownload: true,
    backgroundSync: true,
    smartPriority: true,
    batchProcessing: false,
    offlineMode: false
  });

  const [isLoading, setIsLoading] = useState(false);

  const scanFrequencyOptions = [
    { value: '5', label: '5 minutes', description: 'Most frequent (high battery usage)' },
    { value: '15', label: '15 minutes', description: 'Recommended for active use' },
    { value: '30', label: '30 minutes', description: 'Balanced performance' },
    { value: '60', label: '1 hour', description: 'Battery efficient' },
    { value: '120', label: '2 hours', description: 'Minimal background activity' }
  ];

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = async () => {
    setIsLoading(true);
    
    // Simulate save operation
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Scanning Configuration */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Assignment Scanning</h3>
        
        <div className="space-y-4">
          <Select
            label="Scan Frequency"
            description="How often to check for new assignments"
            options={scanFrequencyOptions}
            value={settings?.scanFrequency}
            onChange={(value) => handleSettingChange('scanFrequency', value)}
            className="mb-4"
          />

          <div className="grid grid-cols-1 gap-4">
            <Checkbox
              label="Auto-download assignment files"
              description="Automatically download PDFs and documents when new assignments are detected"
              checked={settings?.autoDownload}
              onChange={(e) => handleSettingChange('autoDownload', e?.target?.checked)}
            />

            <Checkbox
              label="Background synchronization"
              description="Continue scanning even when the app is not actively being used"
              checked={settings?.backgroundSync}
              onChange={(e) => handleSettingChange('backgroundSync', e?.target?.checked)}
            />

            <Checkbox
              label="Smart priority detection"
              description="Automatically prioritize assignments based on due dates and course importance"
              checked={settings?.smartPriority}
              onChange={(e) => handleSettingChange('smartPriority', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Processing Options */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Processing Options</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Batch processing mode"
            description="Process multiple assignments simultaneously for faster completion"
            checked={settings?.batchProcessing}
            onChange={(e) => handleSettingChange('batchProcessing', e?.target?.checked)}
          />

          <Checkbox
            label="Offline mode support"
            description="Cache assignments for processing when internet connection is unavailable"
            checked={settings?.offlineMode}
            onChange={(e) => handleSettingChange('offlineMode', e?.target?.checked)}
          />
        </div>

        {settings?.batchProcessing && (
          <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Info" size={16} className="text-primary mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-primary">Batch Processing Active</p>
                <p className="text-muted-foreground mt-1">
                  This mode will process up to 5 assignments simultaneously. 
                  Ensure stable internet connection for optimal performance.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Performance Monitoring */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Performance Monitoring</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Zap" size={16} className="text-warning" />
              <span className="text-sm font-medium text-foreground">Processing Speed</span>
            </div>
            <p className="text-lg font-semibold text-foreground">Fast</p>
            <p className="text-xs text-muted-foreground">Avg: 2.3 min/assignment</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Database" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">Storage Used</span>
            </div>
            <p className="text-lg font-semibold text-foreground">1.2 GB</p>
            <p className="text-xs text-muted-foreground">of 5 GB available</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Activity" size={16} className="text-success" />
              <span className="text-sm font-medium text-foreground">Success Rate</span>
            </div>
            <p className="text-lg font-semibold text-foreground">94%</p>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </div>
        </div>
      </div>
      {/* Service Status */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Service Status</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">Assignment Scanner</span>
            </div>
            <span className="text-xs text-success">Running</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">File Downloader</span>
            </div>
            <span className="text-xs text-success">Active</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-warning rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">AI Processor</span>
            </div>
            <span className="text-xs text-warning">Processing (2 queued)</span>
          </div>
        </div>
      </div>
      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          variant="default"
          onClick={handleSaveSettings}
          loading={isLoading}
          iconName="Save"
          iconPosition="left"
        >
          Save Automation Settings
        </Button>
      </div>
    </div>
  );
};

export default AutomationSettings;