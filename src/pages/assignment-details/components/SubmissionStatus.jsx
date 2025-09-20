import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SubmissionStatus = ({ assignment, onSubmit, onViewPortal }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'submitted': return 'CheckCircle';
      case 'pending': return 'Clock';
      case 'draft': return 'Edit';
      case 'overdue': return 'AlertTriangle';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'submitted': return 'text-success bg-success/10 border-success/20';
      case 'pending': return 'text-warning bg-warning/10 border-warning/20';
      case 'draft': return 'text-primary bg-primary/10 border-primary/20';
      case 'overdue': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit();
      }
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDateTime = (dateTime) => {
    return new Date(dateTime)?.toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Upload" size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Submission Status</h3>
            <p className="text-xs text-muted-foreground">Portal integration & tracking</p>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewPortal}
          iconName="ExternalLink"
          iconPosition="right"
        >
          View Portal
        </Button>
      </div>
      {/* Status Overview */}
      <div className="p-4 space-y-4">
        <div className={`flex items-center justify-between p-4 rounded-lg border ${getStatusColor(assignment?.submissionStatus)}`}>
          <div className="flex items-center space-x-3">
            <Icon name={getStatusIcon(assignment?.submissionStatus)} size={20} />
            <div>
              <div className="font-medium">
                {assignment?.submissionStatus === 'submitted' ? 'Successfully Submitted' :
                 assignment?.submissionStatus === 'pending' ? 'Ready for Submission' :
                 assignment?.submissionStatus === 'draft' ? 'Draft Saved' :
                 assignment?.submissionStatus === 'overdue'? 'Submission Overdue' : 'Not Submitted'}
              </div>
              <div className="text-sm opacity-80">
                {assignment?.submissionStatus === 'submitted' && `Submitted on ${formatDateTime(assignment?.submittedAt)}`}
                {assignment?.submissionStatus === 'pending' && 'Solution ready for portal submission'}
                {assignment?.submissionStatus === 'draft' && `Last saved ${assignment?.lastSaved}`}
                {assignment?.submissionStatus === 'overdue' && `Due date was ${formatDateTime(assignment?.dueDate)}`}
              </div>
            </div>
          </div>
          
          {assignment?.submissionStatus !== 'submitted' && (
            <Button
              variant={assignment?.submissionStatus === 'overdue' ? 'destructive' : 'default'}
              size="sm"
              onClick={handleSubmit}
              loading={isSubmitting}
              iconName="Upload"
              iconPosition="left"
              disabled={assignment?.submissionStatus === 'overdue'}
            >
              {assignment?.submissionStatus === 'overdue' ? 'Overdue' : 'Submit Now'}
            </Button>
          )}
        </div>

        {/* Submission Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Submission Details</h4>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Portal Connection</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-success">Connected</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Authentication</span>
                <div className="flex items-center space-x-1">
                  <Icon name="Shield" size={12} className="text-success" />
                  <span className="text-success">Verified</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">File Format</span>
                <span className="text-foreground">{assignment?.submissionFormat}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">File Size</span>
                <span className="text-foreground">{assignment?.solutionFileSize || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-foreground">Timeline</h4>
            
            <div className="space-y-3">
              {assignment?.timeline?.map((event, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    event?.completed ? 'bg-success' : 'bg-muted-foreground'
                  }`}></div>
                  <div className="flex-1">
                    <div className={`text-sm font-medium ${
                      event?.completed ? 'text-foreground' : 'text-muted-foreground'
                    }`}>
                      {event?.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {event?.completed ? formatDateTime(event?.completedAt) : 'Pending'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Submission History */}
        {assignment?.submissionHistory && assignment?.submissionHistory?.length > 0 && (
          <div>
            <h4 className="font-medium text-foreground mb-3">Submission History</h4>
            <div className="space-y-2">
              {assignment?.submissionHistory?.map((submission, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="FileText" size={16} className="text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {submission?.fileName}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {formatDateTime(submission?.submittedAt)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(submission?.status)}`}>
                      {submission?.status}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Download"
                      className="text-muted-foreground hover:text-foreground"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Portal Integration Status */}
        <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div className="text-sm">
              <div className="font-medium text-primary mb-1">Portal Integration Active</div>
              <div className="text-muted-foreground">
                Your assignment will be automatically submitted to Bahria University CMS when you click 'Submit Now'. 
                Ensure your portal credentials are up to date in Settings.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionStatus;