import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const QuickActions = ({ context = 'dashboard', onAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const getActionsForContext = () => {
    const actionMap = {
      dashboard: [
        {
          id: 'sync-all',
          label: 'Sync All Courses',
          icon: 'RefreshCw',
          description: 'Update assignments from all courses',
          variant: 'default'
        },
        {
          id: 'scan-urgent',
          label: 'Scan Urgent',
          icon: 'AlertTriangle',
          description: 'Check for urgent assignments',
          variant: 'warning'
        },
        {
          id: 'generate-report',
          label: 'Generate Report',
          icon: 'FileText',
          description: 'Create progress summary',
          variant: 'outline'
        }
      ],
      courses: [
        {
          id: 'sync-course',
          label: 'Sync Course',
          icon: 'RefreshCw',
          description: 'Update current course assignments',
          variant: 'default'
        },
        {
          id: 'bulk-download',
          label: 'Bulk Download',
          icon: 'Download',
          description: 'Download all assignment files',
          variant: 'outline'
        },
        {
          id: 'mark-reviewed',
          label: 'Mark All Reviewed',
          icon: 'CheckCircle',
          description: 'Mark assignments as reviewed',
          variant: 'success'
        }
      ]
    };

    return actionMap?.[context] || actionMap?.dashboard;
  };

  const actions = getActionsForContext();

  const handleAction = async (actionId) => {
    setIsLoading(true);
    setIsOpen(false);
    
    try {
      if (onAction) {
        await onAction(actionId);
      }
      
      // Simulate action completion
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Action failed:', error);
      setIsLoading(false);
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      {/* Quick Actions Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={toggleMenu}
        disabled={isLoading}
        className="flex items-center space-x-2"
        loading={isLoading}
      >
        <Icon name="Zap" size={16} />
        <span className="hidden sm:inline">Quick Actions</span>
      </Button>
      {/* Actions Dropdown */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu */}
          <div className="absolute top-full right-0 mt-2 w-64 bg-popover border border-border rounded-lg shadow-elevated z-20 animate-fade-in">
            <div className="p-2">
              <div className="text-xs font-medium text-muted-foreground px-2 py-1 mb-1">
                Quick Actions
              </div>
              
              {actions?.map((action) => (
                <button
                  key={action?.id}
                  onClick={() => handleAction(action?.id)}
                  className="w-full flex items-start space-x-3 px-3 py-3 rounded-md text-left transition-smooth hover:bg-muted group"
                >
                  <div className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center ${
                    action?.variant === 'default' ? 'bg-primary/10 text-primary' :
                    action?.variant === 'warning' ? 'bg-warning/10 text-warning' :
                    action?.variant === 'success'? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon name={action?.icon} size={16} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-popover-foreground group-hover:text-foreground">
                      {action?.label}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {action?.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default QuickActions;