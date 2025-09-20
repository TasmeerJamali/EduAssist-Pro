import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AssignmentTable = ({ assignments, onDownloadFiles, onGenerateSolution, onViewDetails }) => {
  const [processingStates, setProcessingStates] = useState({});

  const getStatusBadge = (status) => {
    const statusConfig = {
      'downloaded': { color: 'bg-blue-100 text-blue-800', icon: 'Download' },
      'in-progress': { color: 'bg-yellow-100 text-yellow-800', icon: 'Clock' },
      'completed': { color: 'bg-green-100 text-green-800', icon: 'CheckCircle' },
      'submitted': { color: 'bg-purple-100 text-purple-800', icon: 'Send' },
      'overdue': { color: 'bg-red-100 text-red-800', icon: 'AlertTriangle' },
      'pending': { color: 'bg-gray-100 text-gray-800', icon: 'Circle' }
    };

    const config = statusConfig?.[status] || statusConfig?.['pending'];
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        {status?.charAt(0)?.toUpperCase() + status?.slice(1)?.replace('-', ' ')}
      </span>
    );
  };

  const getTypeBadge = (type) => {
    const typeConfig = {
      'essay': { color: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: 'FileText' },
      'coding': { color: 'bg-green-50 text-green-700 border-green-200', icon: 'Code' },
      'report': { color: 'bg-blue-50 text-blue-700 border-blue-200', icon: 'FileBarChart' },
      'calculation': { color: 'bg-orange-50 text-orange-700 border-orange-200', icon: 'Calculator' },
      'presentation': { color: 'bg-purple-50 text-purple-700 border-purple-200', icon: 'Presentation' }
    };

    const config = typeConfig?.[type] || typeConfig?.['essay'];
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        {type?.charAt(0)?.toUpperCase() + type?.slice(1)}
      </span>
    );
  };

  const getDifficultyBadge = (difficulty) => {
    const difficultyConfig = {
      'easy': { color: 'text-green-600', dots: 1 },
      'medium': { color: 'text-yellow-600', dots: 2 },
      'hard': { color: 'text-red-600', dots: 3 }
    };

    const config = difficultyConfig?.[difficulty] || difficultyConfig?.['medium'];
    
    return (
      <div className="flex items-center gap-1">
        {[...Array(3)]?.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < config?.dots ? config?.color?.replace('text-', 'bg-') : 'bg-gray-200'
            }`}
          />
        ))}
        <span className={`text-xs font-medium ml-1 ${config?.color}`}>
          {difficulty?.charAt(0)?.toUpperCase() + difficulty?.slice(1)}
        </span>
      </div>
    );
  };

  const getPriorityIndicator = (priority, dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const hoursUntilDue = (due - now) / (1000 * 60 * 60);

    if (hoursUntilDue < 0) {
      return <div className="w-1 h-full bg-red-500 rounded-full" title="Overdue" />;
    } else if (hoursUntilDue < 24) {
      return <div className="w-1 h-full bg-red-400 rounded-full animate-pulse" title="Due within 24 hours" />;
    } else if (hoursUntilDue < 72) {
      return <div className="w-1 h-full bg-yellow-400 rounded-full" title="Due within 3 days" />;
    } else if (priority === 'high') {
      return <div className="w-1 h-full bg-orange-400 rounded-full" title="High priority" />;
    }
    return <div className="w-1 h-full bg-gray-200 rounded-full" title="Normal priority" />;
  };

  const getCountdownTimer = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const timeDiff = due - now;

    if (timeDiff < 0) {
      return <span className="text-red-600 font-medium">Overdue</span>;
    }

    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) {
      return <span className="text-muted-foreground">{days}d {hours}h</span>;
    } else if (hours > 0) {
      return <span className="text-yellow-600 font-medium">{hours}h</span>;
    } else {
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      return <span className="text-red-600 font-medium animate-pulse">{minutes}m</span>;
    }
  };

  const handleAction = async (action, assignmentId) => {
    setProcessingStates(prev => ({ ...prev, [`${action}-${assignmentId}`]: true }));
    
    try {
      if (action === 'download') {
        await onDownloadFiles(assignmentId);
      } else if (action === 'generate') {
        await onGenerateSolution(assignmentId);
      } else if (action === 'view') {
        onViewDetails(assignmentId);
      }
    } catch (error) {
      console.error(`${action} failed:`, error);
    } finally {
      setTimeout(() => {
        setProcessingStates(prev => ({ ...prev, [`${action}-${assignmentId}`]: false }));
      }, 2000);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Priority</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Assignment</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Due Date</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Difficulty</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {assignments?.map((assignment) => (
              <tr key={assignment?.id} className="hover:bg-muted/30 transition-smooth">
                <td className="py-4 px-4">
                  <div className="flex items-center h-8">
                    {getPriorityIndicator(assignment?.priority, assignment?.dueDate)}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div>
                    <h3 className="font-medium text-foreground text-sm">{assignment?.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{assignment?.description}</p>
                  </div>
                </td>
                <td className="py-4 px-4">
                  {getTypeBadge(assignment?.type)}
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm">
                    <div className="text-foreground">{new Date(assignment.dueDate)?.toLocaleDateString('en-GB')}</div>
                    <div className="text-xs mt-1">{getCountdownTimer(assignment?.dueDate)}</div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  {getStatusBadge(assignment?.status)}
                </td>
                <td className="py-4 px-4">
                  {getDifficultyBadge(assignment?.difficulty)}
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => handleAction('download', assignment?.id)}
                      loading={processingStates?.[`download-${assignment?.id}`]}
                      iconName="Download"
                      iconSize={14}
                    >
                      Download
                    </Button>
                    <Button
                      variant="default"
                      size="xs"
                      onClick={() => handleAction('generate', assignment?.id)}
                      loading={processingStates?.[`generate-${assignment?.id}`]}
                      iconName="Zap"
                      iconSize={14}
                    >
                      Generate
                    </Button>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => handleAction('view', assignment?.id)}
                      iconName="Eye"
                      iconSize={14}
                    >
                      View
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden divide-y divide-border">
        {assignments?.map((assignment) => (
          <div key={assignment?.id} className="p-4">
            <div className="flex items-start gap-3">
              {getPriorityIndicator(assignment?.priority, assignment?.dueDate)}
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-medium text-foreground text-sm">{assignment?.title}</h3>
                  {getStatusBadge(assignment?.status)}
                </div>
                
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{assignment?.description}</p>
                
                <div className="flex items-center gap-4 mb-3 text-xs">
                  <div className="flex items-center gap-1">
                    <Icon name="Calendar" size={12} className="text-muted-foreground" />
                    <span className="text-foreground">{new Date(assignment.dueDate)?.toLocaleDateString('en-GB')}</span>
                  </div>
                  <div>{getCountdownTimer(assignment?.dueDate)}</div>
                </div>
                
                <div className="flex items-center justify-between gap-2 mb-3">
                  {getTypeBadge(assignment?.type)}
                  {getDifficultyBadge(assignment?.difficulty)}
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => handleAction('download', assignment?.id)}
                    loading={processingStates?.[`download-${assignment?.id}`]}
                    iconName="Download"
                    iconSize={14}
                  >
                    Download
                  </Button>
                  <Button
                    variant="default"
                    size="xs"
                    onClick={() => handleAction('generate', assignment?.id)}
                    loading={processingStates?.[`generate-${assignment?.id}`]}
                    iconName="Zap"
                    iconSize={14}
                  >
                    Generate
                  </Button>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleAction('view', assignment?.id)}
                    iconName="Eye"
                    iconSize={14}
                  >
                    View
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {assignments?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="FileX" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No assignments found</h3>
          <p className="text-muted-foreground">Try adjusting your filters or check back later for new assignments.</p>
        </div>
      )}
    </div>
  );
};

export default AssignmentTable;