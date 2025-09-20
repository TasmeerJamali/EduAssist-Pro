import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Input from '../../../components/ui/Input';

const NotificationSettings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    deadlineReminders: true,
    newAssignmentAlerts: true,
    completionNotifications: true,
    weeklyDigest: true,
    reminderTiming: '24',
    emailAddress: 'student@bahria.edu.pk',
    phoneNumber: '+92-300-1234567'
  });

  const [isLoading, setIsLoading] = useState(false);

  const reminderTimingOptions = [
    { value: '1', label: '1 hour before', description: 'Last minute reminder' },
    { value: '6', label: '6 hours before', description: 'Same day reminder' },
    { value: '24', label: '1 day before', description: 'Recommended timing' },
    { value: '48', label: '2 days before', description: 'Early planning' },
    { value: '72', label: '3 days before', description: 'Maximum advance notice' }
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

  const handleTestNotification = () => {
    // Simulate test notification
    alert('Test notification sent! Check your email and push notifications.');
  };

  return (
    <div className="space-y-6">
      {/* Notification Channels */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Notification Channels</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Email notifications"
            description="Receive notifications via email at your registered address"
            checked={settings?.emailNotifications}
            onChange={(e) => handleSettingChange('emailNotifications', e?.target?.checked)}
          />

          <Checkbox
            label="Push notifications"
            description="Browser notifications when the app is open or in background"
            checked={settings?.pushNotifications}
            onChange={(e) => handleSettingChange('pushNotifications', e?.target?.checked)}
          />

          <Checkbox
            label="SMS notifications"
            description="Text message alerts for urgent assignments (premium feature)"
            checked={settings?.smsNotifications}
            onChange={(e) => handleSettingChange('smsNotifications', e?.target?.checked)}
          />
        </div>

        {settings?.smsNotifications && (
          <div className="mt-4 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Crown" size={16} className="text-warning mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-warning">Premium Feature</p>
                <p className="text-muted-foreground mt-1">
                  SMS notifications require a premium subscription. 
                  Upgrade to receive text alerts for urgent assignments.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Contact Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Contact Information</h3>
        
        <div className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            value={settings?.emailAddress}
            onChange={(e) => handleSettingChange('emailAddress', e?.target?.value)}
            description="Primary email for receiving notifications"
          />

          <Input
            label="Phone Number"
            type="tel"
            value={settings?.phoneNumber}
            onChange={(e) => handleSettingChange('phoneNumber', e?.target?.value)}
            description="For SMS notifications (premium feature)"
            disabled={!settings?.smsNotifications}
          />
        </div>
      </div>
      {/* Notification Types */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Notification Types</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Deadline reminders"
            description="Get notified before assignment due dates"
            checked={settings?.deadlineReminders}
            onChange={(e) => handleSettingChange('deadlineReminders', e?.target?.checked)}
          />

          <Checkbox
            label="New assignment alerts"
            description="Immediate notification when new assignments are detected"
            checked={settings?.newAssignmentAlerts}
            onChange={(e) => handleSettingChange('newAssignmentAlerts', e?.target?.checked)}
          />

          <Checkbox
            label="Completion notifications"
            description="Confirmation when assignments are successfully processed"
            checked={settings?.completionNotifications}
            onChange={(e) => handleSettingChange('completionNotifications', e?.target?.checked)}
          />

          <Checkbox
            label="Weekly digest"
            description="Summary of completed assignments and upcoming deadlines"
            checked={settings?.weeklyDigest}
            onChange={(e) => handleSettingChange('weeklyDigest', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Timing Preferences */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Timing Preferences</h3>
        
        <div className="space-y-4">
          <Select
            label="Deadline Reminder Timing"
            description="When to send deadline reminders before due date"
            options={reminderTimingOptions}
            value={settings?.reminderTiming}
            onChange={(value) => handleSettingChange('reminderTiming', value)}
            className="mb-4"
          />

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Quiet Hours</span>
              <span className="text-xs text-muted-foreground">11:00 PM - 7:00 AM</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Notifications will be delayed during quiet hours unless marked as urgent
            </p>
          </div>
        </div>
      </div>
      {/* Notification History */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Notifications</h3>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
            <Icon name="Bell" size={16} className="text-primary mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">New assignment detected</p>
              <p className="text-xs text-muted-foreground">Database Systems - Assignment 3 • 2 hours ago</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
            <Icon name="Clock" size={16} className="text-warning mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">Deadline reminder</p>
              <p className="text-xs text-muted-foreground">Software Engineering - Project due tomorrow • 5 hours ago</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
            <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">Assignment completed</p>
              <p className="text-xs text-muted-foreground">Data Structures - Lab 5 processed successfully • 1 day ago</p>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <Button
          variant="outline"
          onClick={handleTestNotification}
          iconName="Send"
          iconPosition="left"
        >
          Send Test Notification
        </Button>

        <Button
          variant="default"
          onClick={handleSaveSettings}
          loading={isLoading}
          iconName="Save"
          iconPosition="left"
        >
          Save Notification Settings
        </Button>
      </div>
    </div>
  );
};

export default NotificationSettings;