import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseCard = ({ course, onViewAssignments }) => {
  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-success';
    if (percentage >= 60) return 'bg-warning';
    return 'bg-error';
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'overdue':
        return 'bg-error/10 text-error border-error/20';
      case 'due-soon':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'completed':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const formatLastSync = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle hover:shadow-medium transition-smooth">
      {/* Course Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="text-lg font-semibold text-foreground">{course?.name}</h3>
            {course?.hasNewAssignments && (
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse-soft"></div>
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-2">{course?.instructor}</p>
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <span>{course?.code}</span>
            <span>•</span>
            <span>{course?.credits} Credits</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadgeColor(course?.status)}`}>
            {course?.status === 'overdue' && 'Overdue'}
            {course?.status === 'due-soon' && 'Due Soon'}
            {course?.status === 'completed' && 'Up to Date'}
            {course?.status === 'active' && 'Active'}
          </div>
        </div>
      </div>
      {/* Assignment Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-foreground">{course?.totalAssignments}</div>
          <div className="text-xs text-muted-foreground">Total</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-warning">{course?.pendingAssignments}</div>
          <div className="text-xs text-muted-foreground">Pending</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-success">{course?.completedAssignments}</div>
          <div className="text-xs text-muted-foreground">Completed</div>
        </div>
      </div>
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Progress</span>
          <span className="text-sm text-muted-foreground">{course?.completionPercentage}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(course?.completionPercentage)}`}
            style={{ width: `${course?.completionPercentage}%` }}
          ></div>
        </div>
      </div>
      {/* Recent Activity */}
      {course?.recentActivity && (
        <div className="mb-4 p-3 bg-muted/50 rounded-md">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-xs font-medium text-foreground">Recent Activity</span>
          </div>
          <p className="text-xs text-muted-foreground">{course?.recentActivity}</p>
        </div>
      )}
      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="RefreshCw" size={12} />
          <span>Last sync: {formatLastSync(course?.lastSync)}</span>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewAssignments(course?.id)}
          className="flex items-center space-x-2"
        >
          <Icon name="BookOpen" size={14} />
          <span>View Assignments</span>
        </Button>
      </div>
    </div>
  );
};

export default CourseCard;