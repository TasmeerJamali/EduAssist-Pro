import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UrgentAssignments = ({ assignments, onViewDetails }) => {
  const formatTimeRemaining = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    
    if (diff < 0) return 'Overdue';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const getUrgencyColor = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    const hours = diff / (1000 * 60 * 60);
    
    if (diff < 0) return 'text-error';
    if (hours < 24) return 'text-error';
    if (hours < 48) return 'text-warning';
    return 'text-foreground';
  };

  const getUrgencyIcon = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    const hours = diff / (1000 * 60 * 60);
    
    if (diff < 0) return 'AlertCircle';
    if (hours < 24) return 'Clock';
    return 'Calendar';
  };

  if (!assignments || assignments?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="CheckCircle" size={18} className="text-success" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">Urgent Assignments</h2>
        </div>
        
        <div className="text-center py-8">
          <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">All Caught Up!</h3>
          <p className="text-muted-foreground">No urgent assignments at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-error/10 rounded-lg flex items-center justify-center">
            <Icon name="AlertTriangle" size={18} className="text-error" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">Urgent Assignments</h2>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span>{assignments?.length} urgent</span>
        </div>
      </div>
      <div className="space-y-4">
        {assignments?.map((assignment) => (
          <div key={assignment?.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border/50 hover:bg-muted/50 transition-smooth">
            <div className="flex items-start space-x-3 flex-1">
              <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center border border-border">
                <Icon 
                  name={getUrgencyIcon(assignment?.dueDate)} 
                  size={16} 
                  className={getUrgencyColor(assignment?.dueDate)} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-foreground mb-1 truncate">
                  {assignment?.title}
                </h3>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                  <span>{assignment?.courseName}</span>
                  <span>•</span>
                  <span>{assignment?.type}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={12} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    Due: {new Date(assignment.dueDate)?.toLocaleDateString('en-GB')}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className={`text-sm font-medium ${getUrgencyColor(assignment?.dueDate)}`}>
                  {formatTimeRemaining(assignment?.dueDate)}
                </div>
                <div className="text-xs text-muted-foreground">remaining</div>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewDetails(assignment?.id)}
                className="flex items-center space-x-2"
              >
                <Icon name="ExternalLink" size={14} />
                <span className="hidden sm:inline">View</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
      {assignments?.length > 3 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            className="w-full flex items-center justify-center space-x-2"
            onClick={() => onViewDetails('all')}
          >
            <span>View All Urgent Assignments</span>
            <Icon name="ArrowRight" size={14} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default UrgentAssignments;