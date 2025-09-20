import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';


const SecuritySettings = () => {
  const [settings, setSettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: true,
    encryptLocalData: true,
    secureConnection: true,
    loginAlerts: true,
    dataBackup: true,
    autoLogout: true
  });

  const [securityInfo, setSecurityInfo] = useState({
    lastLogin: '2024-09-20 14:15:22',
    activeDevices: 2,
    encryptionStatus: 'AES-256',
    backupStatus: 'Up to date'
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showBackupKey, setShowBackupKey] = useState(false);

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

  const handleGenerateBackupKey = () => {
    setShowBackupKey(true);
  };

  const handleRevokeAllSessions = () => {
    if (confirm('This will log you out from all devices. Continue?')) {
      alert('All sessions have been revoked. Please log in again.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Security Overview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Security Overview</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Shield" size={16} className="text-success" />
              <span className="text-sm font-medium text-foreground">Encryption</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{securityInfo?.encryptionStatus}</p>
            <p className="text-xs text-muted-foreground">Data encryption active</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Smartphone" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">Active Devices</span>
            </div>
            <p className="text-lg font-semibold text-foreground">{securityInfo?.activeDevices}</p>
            <p className="text-xs text-muted-foreground">Logged in devices</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-warning" />
              <span className="text-sm font-medium text-foreground">Last Login</span>
            </div>
            <p className="text-sm font-semibold text-foreground">Today 2:15 PM</p>
            <p className="text-xs text-muted-foreground">From this device</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Database" size={16} className="text-success" />
              <span className="text-sm font-medium text-foreground">Backup Status</span>
            </div>
            <p className="text-sm font-semibold text-foreground">{securityInfo?.backupStatus}</p>
            <p className="text-xs text-muted-foreground">Last: 1 hour ago</p>
          </div>
        </div>
      </div>
      {/* Authentication Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Authentication & Access</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Two-factor authentication"
            description="Add an extra layer of security with SMS or authenticator app verification"
            checked={settings?.twoFactorAuth}
            onChange={(e) => handleSettingChange('twoFactorAuth', e?.target?.checked)}
          />

          <Checkbox
            label="Session timeout"
            description="Automatically log out after 30 minutes of inactivity"
            checked={settings?.sessionTimeout}
            onChange={(e) => handleSettingChange('sessionTimeout', e?.target?.checked)}
          />

          <Checkbox
            label="Login alerts"
            description="Get notified when your account is accessed from a new device"
            checked={settings?.loginAlerts}
            onChange={(e) => handleSettingChange('loginAlerts', e?.target?.checked)}
          />

          <Checkbox
            label="Auto-logout on browser close"
            description="Automatically end session when browser is closed"
            checked={settings?.autoLogout}
            onChange={(e) => handleSettingChange('autoLogout', e?.target?.checked)}
          />
        </div>

        {settings?.twoFactorAuth && (
          <div className="mt-4 p-4 bg-success/10 border border-success/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Shield" size={16} className="text-success mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-success">Two-Factor Authentication Enabled</p>
                <p className="text-muted-foreground mt-1">
                  Your account is protected with 2FA. You'll need to verify your identity 
                  with your phone when logging in from new devices.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Data Protection */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Data Protection</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Encrypt local data"
            description="Encrypt all data stored locally on your device"
            checked={settings?.encryptLocalData}
            onChange={(e) => handleSettingChange('encryptLocalData', e?.target?.checked)}
          />

          <Checkbox
            label="Secure connection only"
            description="Only connect to university portal using encrypted HTTPS connections"
            checked={settings?.secureConnection}
            onChange={(e) => handleSettingChange('secureConnection', e?.target?.checked)}
          />

          <Checkbox
            label="Automatic data backup"
            description="Regularly backup your settings and preferences securely"
            checked={settings?.dataBackup}
            onChange={(e) => handleSettingChange('dataBackup', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Active Sessions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Active Sessions</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRevokeAllSessions}
            iconName="LogOut"
            iconPosition="left"
          >
            Revoke All
          </Button>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Monitor" size={16} className="text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">Windows Desktop</p>
                <p className="text-xs text-muted-foreground">Chrome • Current session</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-success">Active</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Smartphone" size={16} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Mobile Device</p>
                <p className="text-xs text-muted-foreground">Safari • Last active: 2 hours ago</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" iconName="X">
              End
            </Button>
          </div>
        </div>
      </div>
      {/* Backup & Recovery */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Backup & Recovery</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Recovery Key</p>
              <p className="text-xs text-muted-foreground">Use this key to recover your account if you lose access</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleGenerateBackupKey}
              iconName="Key"
              iconPosition="left"
            >
              Generate Key
            </Button>
          </div>

          {showBackupKey && (
            <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-start space-x-2 mb-3">
                <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-warning">Important: Save This Key Securely</p>
                  <p className="text-muted-foreground mt-1">
                    Store this recovery key in a safe place. You'll need it to recover your account.
                  </p>
                </div>
              </div>
              <div className="bg-card border border-border rounded p-3 font-mono text-sm">
                EDUASSIST-RECOVERY-KEY-2024-ABC123-DEF456-GHI789
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button variant="outline" iconName="Download" iconPosition="left">
              Export Settings
            </Button>
            <Button variant="outline" iconName="Upload" iconPosition="left">
              Import Settings
            </Button>
          </div>
        </div>
      </div>
      {/* Security Recommendations */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Security Recommendations</h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-success/10 border border-success/20 rounded-lg">
            <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-success">Strong Password</p>
              <p className="text-muted-foreground">Your password meets security requirements</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-warning">Enable Two-Factor Authentication</p>
              <p className="text-muted-foreground">Add extra security to protect your account</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-primary/10 border border-primary/20 rounded-lg">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-primary">Regular Security Checkups</p>
              <p className="text-muted-foreground">Review your security settings monthly</p>
            </div>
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
          Save Security Settings
        </Button>
      </div>
    </div>
  );
};

export default SecuritySettings;