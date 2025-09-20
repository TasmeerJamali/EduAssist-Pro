import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AssignmentHeader = ({ assignment, onBack, onMarkComplete, isCompleting }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'text-success bg-success/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return 'text-success bg-success/10';
      case 'in-progress': return 'text-warning bg-warning/10';
      case 'pending': return 'text-error bg-error/10';
      case 'overdue': return 'text-destructive bg-destructive/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatTimeRemaining = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    
    if (diff < 0) return 'Overdue';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h remaining`;
    return `${hours}h remaining`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          iconName="ArrowLeft"
          iconPosition="left"
          className="text-muted-foreground hover:text-foreground"
        >
          Back to Courses
        </Button>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Share2"
            iconPosition="left"
          >
            Share
          </Button>
          
          <Button
            variant="default"
            size="sm"
            onClick={onMarkComplete}
            loading={isCompleting}
            iconName="CheckCircle"
            iconPosition="left"
            disabled={assignment?.status === 'completed'}
          >
            {assignment?.status === 'completed' ? 'Completed' : 'Mark Complete'}
          </Button>
        </div>
      </div>
      {/* Assignment Title & Course */}
      <div className="mb-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {assignment?.title}
            </h1>
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Icon name="BookOpen" size={16} />
              <span className="font-medium">{assignment?.course}</span>
              <span>•</span>
              <span>{assignment?.courseCode}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(assignment?.difficulty)}`}>
              {assignment?.difficulty}
            </span>
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(assignment?.status)}`}>
              {assignment?.status}
            </span>
          </div>
        </div>
      </div>
      {/* Due Date & Progress */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
          <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
            <Icon name="Clock" size={20} className="text-error" />
          </div>
          <div>
            <div className="text-sm font-medium text-foreground">Due Date</div>
            <div className="text-xs text-muted-foreground">
              {new Date(assignment.dueDate)?.toLocaleDateString('en-GB')} at {assignment?.dueTime}
            </div>
            <div className="text-xs font-medium text-error">
              {formatTimeRemaining(assignment?.dueDate)}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Target" size={20} className="text-primary" />
          </div>
          <div>
            <div className="text-sm font-medium text-foreground">Progress</div>
            <div className="text-xs text-muted-foreground">Solution Generated</div>
            <div className="text-xs font-medium text-primary">
              {assignment?.progress}% Complete
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
          <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Award" size={20} className="text-success" />
          </div>
          <div>
            <div className="text-sm font-medium text-foreground">Max Marks</div>
            <div className="text-xs text-muted-foreground">Total Points</div>
            <div className="text-xs font-medium text-success">
              {assignment?.maxMarks} Points
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentHeader;