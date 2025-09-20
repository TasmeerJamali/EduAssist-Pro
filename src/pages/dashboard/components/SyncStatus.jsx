import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SyncStatus = ({ lastSync, onSync, isAutoSyncEnabled, onToggleAutoSync }) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [nextAutoSync, setNextAutoSync] = useState(null);

  useEffect(() => {
    if (isAutoSyncEnabled) {
      const interval = setInterval(() => {
        const now = new Date();
        const nextSync = new Date(now.getTime() + (15 * 60 * 1000)); // Next sync in 15 minutes
        setNextAutoSync(nextSync);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isAutoSyncEnabled]);

  const handleSync = async () => {
    setIsSyncing(true);
    setSyncProgress(0);

    // Simulate sync progress
    const progressInterval = setInterval(() => {
      setSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    try {
      await onSync();
      setTimeout(() => {
        setIsSyncing(false);
        setSyncProgress(0);
      }, 2000);
    } catch (error) {
      console.error('Sync failed:', error);
      setIsSyncing(false);
      setSyncProgress(0);
    }
  };

  const formatLastSync = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    return `${days} days ago`;
  };

  const formatNextSync = (date) => {
    if (!date) return null;
    const now = new Date();
    const diff = date - now;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes <= 0) return 'Now';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
  };

  const getSyncStatusColor = () => {
    const now = new Date();
    const diff = now - lastSync;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 5) return 'text-success';
    if (minutes < 30) return 'text-warning';
    return 'text-error';
  };

  const getSyncStatusIcon = () => {
    const now = new Date();
    const diff = now - lastSync;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 5) return 'CheckCircle';
    if (minutes < 30) return 'Clock';
    return 'AlertCircle';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="RefreshCw" size={18} className="text-primary" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">Sync Status</h2>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={handleSync}
          disabled={isSyncing}
          loading={isSyncing}
          className="flex items-center space-x-2"
        >
          <Icon name="RefreshCw" size={14} />
          <span>Sync Now</span>
        </Button>
      </div>
      {/* Sync Progress */}
      {isSyncing && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Syncing...</span>
            <span className="text-sm text-muted-foreground">{syncProgress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-2 bg-primary rounded-full transition-all duration-300"
              style={{ width: `${syncProgress}%` }}
            ></div>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            Checking for new assignments and updates...
          </div>
        </div>
      )}
      {/* Last Sync Status */}
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon 
              name={getSyncStatusIcon()} 
              size={16} 
              className={getSyncStatusColor()} 
            />
            <div>
              <div className="text-sm font-medium text-foreground">Last Sync</div>
              <div className="text-xs text-muted-foreground">Portal connection status</div>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-sm font-medium ${getSyncStatusColor()}`}>
              {formatLastSync(lastSync)}
            </div>
            <div className="text-xs text-muted-foreground">
              {new Date(lastSync)?.toLocaleTimeString('en-GB', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </div>
          </div>
        </div>

        {/* Auto Sync Toggle */}
        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon 
              name={isAutoSyncEnabled ? "Zap" : "ZapOff"} 
              size={16} 
              className={isAutoSyncEnabled ? "text-primary" : "text-muted-foreground"} 
            />
            <div>
              <div className="text-sm font-medium text-foreground">Auto Sync</div>
              <div className="text-xs text-muted-foreground">
                {isAutoSyncEnabled ? 'Every 15 minutes' : 'Disabled'}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {isAutoSyncEnabled && nextAutoSync && (
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Next in</div>
                <div className="text-sm font-medium text-primary">
                  {formatNextSync(nextAutoSync)}
                </div>
              </div>
            )}
            <button
              onClick={onToggleAutoSync}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAutoSyncEnabled ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAutoSyncEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Connection Status */}
        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Wifi" size={16} className="text-success" />
            <div>
              <div className="text-sm font-medium text-foreground">Portal Connection</div>
              <div className="text-xs text-muted-foreground">Bahria University CMS</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft"></div>
            <span className="text-sm font-medium text-success">Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SyncStatus;