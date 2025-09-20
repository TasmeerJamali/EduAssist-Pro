import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Input from '../../../components/ui/Input';

const FileManagementSettings = () => {
  const [settings, setSettings] = useState({
    downloadLocation: 'downloads',
    organizationPattern: 'course-date',
    autoCleanup: true,
    cleanupDays: '30',
    fileNaming: 'descriptive',
    createBackups: true,
    compressFiles: false,
    maxFileSize: '50'
  });

  const [storageInfo, setStorageInfo] = useState({
    used: 1.2,
    total: 5.0,
    assignments: 0.8,
    solutions: 0.3,
    cache: 0.1
  });

  const [isLoading, setIsLoading] = useState(false);

  const downloadLocationOptions = [
    { value: 'downloads', label: 'Downloads folder', description: 'Default browser downloads location' },
    { value: 'documents', label: 'Documents folder', description: 'User documents directory' },
    { value: 'desktop', label: 'Desktop', description: 'Easy access from desktop' },
    { value: 'custom', label: 'Custom location', description: 'Choose specific folder' }
  ];

  const organizationPatternOptions = [
    { value: 'course-date', label: 'Course → Date', description: 'CS101/2024-01-15/Assignment1.pdf' },
    { value: 'date-course', label: 'Date → Course', description: '2024-01-15/CS101/Assignment1.pdf' },
    { value: 'course-type', label: 'Course → Type', description: 'CS101/Assignments/Assignment1.pdf' },
    { value: 'flat', label: 'Flat structure', description: 'All files in one folder' }
  ];

  const fileNamingOptions = [
    { value: 'descriptive', label: 'Descriptive', description: 'CS101_Database_Assignment_3_2024.pdf' },
    { value: 'simple', label: 'Simple', description: 'Assignment_3.pdf' },
    { value: 'timestamp', label: 'With timestamp', description: 'Assignment_3_20240115_143022.pdf' }
  ];

  const cleanupDaysOptions = [
    { value: '7', label: '7 days', description: 'Weekly cleanup' },
    { value: '30', label: '30 days', description: 'Monthly cleanup (recommended)' },
    { value: '90', label: '90 days', description: 'Quarterly cleanup' },
    { value: '365', label: '1 year', description: 'Annual cleanup' },
    { value: 'never', label: 'Never', description: 'Manual cleanup only' }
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

  const handleCleanupNow = () => {
    // Simulate cleanup operation
    alert('Cleanup completed! Freed 150 MB of storage space.');
  };

  const getStoragePercentage = () => {
    return (storageInfo?.used / storageInfo?.total) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Storage Overview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Storage Overview</h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-foreground">Storage Used</span>
              <span className="text-muted-foreground">{storageInfo?.used} GB of {storageInfo?.total} GB</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary rounded-full h-2 transition-all duration-300"
                style={{ width: `${getStoragePercentage()}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="FileText" size={14} className="text-primary" />
                <span className="text-xs font-medium text-foreground">Assignments</span>
              </div>
              <p className="text-sm font-semibold text-foreground">{storageInfo?.assignments} GB</p>
            </div>

            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="Lightbulb" size={14} className="text-success" />
                <span className="text-xs font-medium text-foreground">Solutions</span>
              </div>
              <p className="text-sm font-semibold text-foreground">{storageInfo?.solutions} GB</p>
            </div>

            <div className="p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name="Database" size={14} className="text-warning" />
                <span className="text-xs font-medium text-foreground">Cache</span>
              </div>
              <p className="text-sm font-semibold text-foreground">{storageInfo?.cache} GB</p>
            </div>
          </div>
        </div>
      </div>
      {/* Download Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Download Settings</h3>
        
        <div className="space-y-4">
          <Select
            label="Download Location"
            description="Where to save downloaded assignment files"
            options={downloadLocationOptions}
            value={settings?.downloadLocation}
            onChange={(value) => handleSettingChange('downloadLocation', value)}
            className="mb-4"
          />

          {settings?.downloadLocation === 'custom' && (
            <Input
              label="Custom Path"
              type="text"
              placeholder="/Users/student/EduAssist"
              description="Enter the full path to your preferred download location"
            />
          )}

          <Input
            label="Maximum File Size (MB)"
            type="number"
            value={settings?.maxFileSize}
            onChange={(e) => handleSettingChange('maxFileSize', e?.target?.value)}
            description="Skip downloading files larger than this size"
            min="1"
            max="500"
          />
        </div>
      </div>
      {/* Organization Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">File Organization</h3>
        
        <div className="space-y-4">
          <Select
            label="Organization Pattern"
            description="How to organize downloaded files in folders"
            options={organizationPatternOptions}
            value={settings?.organizationPattern}
            onChange={(value) => handleSettingChange('organizationPattern', value)}
            className="mb-4"
          />

          <Select
            label="File Naming Convention"
            description="How to name downloaded files"
            options={fileNamingOptions}
            value={settings?.fileNaming}
            onChange={(value) => handleSettingChange('fileNaming', value)}
            className="mb-4"
          />

          <div className="grid grid-cols-1 gap-4">
            <Checkbox
              label="Create backup copies"
              description="Keep backup copies of important assignment files"
              checked={settings?.createBackups}
              onChange={(e) => handleSettingChange('createBackups', e?.target?.checked)}
            />

            <Checkbox
              label="Compress large files"
              description="Automatically compress files larger than 10MB to save space"
              checked={settings?.compressFiles}
              onChange={(e) => handleSettingChange('compressFiles', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Cleanup Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Automatic Cleanup</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Enable automatic cleanup"
            description="Automatically remove old files to free up storage space"
            checked={settings?.autoCleanup}
            onChange={(e) => handleSettingChange('autoCleanup', e?.target?.checked)}
          />

          {settings?.autoCleanup && (
            <Select
              label="Cleanup Frequency"
              description="How often to remove old files"
              options={cleanupDaysOptions}
              value={settings?.cleanupDays}
              onChange={(value) => handleSettingChange('cleanupDays', value)}
              className="mb-4"
            />
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={handleCleanupNow}
              iconName="Trash2"
              iconPosition="left"
            >
              Clean Up Now
            </Button>

            <div className="text-sm text-muted-foreground flex items-center space-x-2">
              <Icon name="Info" size={14} />
              <span>Last cleanup: 3 days ago</span>
            </div>
          </div>
        </div>
      </div>
      {/* File Types */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Supported File Types</h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { type: 'PDF', icon: 'FileText', color: 'text-red-500' },
            { type: 'DOC/DOCX', icon: 'FileText', color: 'text-blue-500' },
            { type: 'PPT/PPTX', icon: 'Presentation', color: 'text-orange-500' },
            { type: 'XLS/XLSX', icon: 'Sheet', color: 'text-green-500' },
            { type: 'Images', icon: 'Image', color: 'text-purple-500' },
            { type: 'Videos', icon: 'Video', color: 'text-pink-500' },
            { type: 'Archives', icon: 'Archive', color: 'text-yellow-500' },
            { type: 'Code Files', icon: 'Code', color: 'text-gray-500' }
          ]?.map((fileType) => (
            <div key={fileType?.type} className="flex items-center space-x-2 p-2 bg-muted rounded-lg">
              <Icon name={fileType?.icon} size={16} className={fileType?.color} />
              <span className="text-xs font-medium text-foreground">{fileType?.type}</span>
            </div>
          ))}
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
          Save File Settings
        </Button>
      </div>
    </div>
  );
};

export default FileManagementSettings;