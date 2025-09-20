import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AccountSettings = () => {
  const [credentials, setCredentials] = useState({
    username: 'student123',
    password: '••••••••',
    studentId: 'BU-2021-CS-001'
  });
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('connected');
  const [showPassword, setShowPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (field, value) => {
    setCredentials(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTestConnection = async () => {
    setIsConnecting(true);
    
    // Simulate connection test
    setTimeout(() => {
      setConnectionStatus('connected');
      setIsConnecting(false);
    }, 2000);
  };

  const handleSaveCredentials = () => {
    setIsEditing(false);
    // Simulate save with success feedback
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'text-success';
      case 'disconnected': return 'text-error';
      case 'testing': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = () => {
    switch (connectionStatus) {
      case 'connected': return 'CheckCircle';
      case 'disconnected': return 'XCircle';
      case 'testing': return 'Clock';
      default: return 'AlertCircle';
    }
  };

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Portal Connection</h3>
          <div className={`flex items-center space-x-2 ${getStatusColor()}`}>
            <Icon name={getStatusIcon()} size={16} />
            <span className="text-sm font-medium capitalize">{connectionStatus}</span>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Bahria University CMS</p>
              <p className="text-xs text-muted-foreground">Last connected: 2 minutes ago</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleTestConnection}
              loading={isConnecting}
              iconName="RefreshCw"
              iconPosition="left"
            >
              Test Connection
            </Button>
          </div>
          
          {connectionStatus === 'connected' && (
            <div className="flex items-center space-x-2 text-sm text-success">
              <Icon name="Shield" size={16} />
              <span>Credentials encrypted and stored securely</span>
            </div>
          )}
        </div>
      </div>
      {/* Credentials Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Login Credentials</h3>
          <Button
            variant={isEditing ? "default" : "outline"}
            size="sm"
            onClick={() => isEditing ? handleSaveCredentials() : setIsEditing(true)}
            iconName={isEditing ? "Save" : "Edit"}
            iconPosition="left"
          >
            {isEditing ? 'Save Changes' : 'Edit'}
          </Button>
        </div>

        <div className="space-y-4">
          <Input
            label="Student ID"
            type="text"
            value={credentials?.studentId}
            onChange={(e) => handleInputChange('studentId', e?.target?.value)}
            disabled={!isEditing}
            description="Your Bahria University student identification number"
          />

          <Input
            label="CMS Username"
            type="text"
            value={credentials?.username}
            onChange={(e) => handleInputChange('username', e?.target?.value)}
            disabled={!isEditing}
            description="Your portal login username"
          />

          <div className="relative">
            <Input
              label="CMS Password"
              type={showPassword ? "text" : "password"}
              value={credentials?.password}
              onChange={(e) => handleInputChange('password', e?.target?.value)}
              disabled={!isEditing}
              description="Your portal login password (encrypted in storage)"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-8 text-muted-foreground hover:text-foreground transition-smooth"
            >
              <Icon name={showPassword ? "EyeOff" : "Eye"} size={16} />
            </button>
          </div>
        </div>

        {isEditing && (
          <div className="mt-4 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-warning">Security Notice</p>
                <p className="text-muted-foreground mt-1">
                  Credentials are encrypted using AES-256 encryption before storage. 
                  Only use your official Bahria University portal credentials.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Session Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Session Management</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Active Session</p>
              <p className="text-xs text-muted-foreground">Started: Today at 2:15 PM</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-success">Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Clock" size={16} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Session Duration</span>
              </div>
              <p className="text-lg font-semibold text-foreground">2h 45m</p>
            </div>

            <div className="p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Activity" size={16} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Last Activity</span>
              </div>
              <p className="text-lg font-semibold text-foreground">2 min ago</p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            iconName="LogOut"
            iconPosition="left"
            className="w-full sm:w-auto"
          >
            End Session
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;