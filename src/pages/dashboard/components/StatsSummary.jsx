import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsSummary = ({ stats }) => {
  const statItems = [
    {
      id: 'total',
      label: 'Total Assignments',
      value: stats?.totalAssignments,
      icon: 'BookOpen',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      change: stats?.totalChange,
      changeType: 'neutral'
    },
    {
      id: 'pending',
      label: 'Pending',
      value: stats?.pendingAssignments,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      change: stats?.pendingChange,
      changeType: 'negative'
    },
    {
      id: 'completed',
      label: 'Completed',
      value: stats?.completedAssignments,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10',
      change: stats?.completedChange,
      changeType: 'positive'
    },
    {
      id: 'overdue',
      label: 'Overdue',
      value: stats?.overdueAssignments,
      icon: 'AlertCircle',
      color: 'text-error',
      bgColor: 'bg-error/10',
      change: stats?.overdueChange,
      changeType: 'negative'
    }
  ];

  const formatChange = (change, type) => {
    if (!change || change === 0) return null;
    
    const isPositive = change > 0;
    const changeColor = type === 'positive' ? (isPositive ?'text-success' : 'text-error')
      : (isPositive ? 'text-error' : 'text-success');
    
    return (
      <div className={`flex items-center space-x-1 text-xs ${changeColor}`}>
        <Icon 
          name={isPositive ? "TrendingUp" : "TrendingDown"} 
          size={12} 
        />
        <span>{Math.abs(change)}</span>
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Summary Statistics</h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="BarChart3" size={16} />
          <span>This Week</span>
        </div>
      </div>
      <div className="space-y-4">
        {statItems?.map((item) => (
          <div key={item?.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 ${item?.bgColor} rounded-lg flex items-center justify-center`}>
                <Icon name={item?.icon} size={18} className={item?.color} />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{item?.label}</div>
                <div className="text-xs text-muted-foreground">Current count</div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">{item?.value}</div>
              {formatChange(item?.change, item?.changeType)}
            </div>
          </div>
        ))}
      </div>
      {/* Completion Rate */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-foreground">Overall Completion Rate</span>
          <span className="text-sm text-muted-foreground">{stats?.completionRate}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="h-2 bg-success rounded-full transition-all duration-500"
            style={{ width: `${stats?.completionRate}%` }}
          ></div>
        </div>
        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span>Target: 85%</span>
          <span className={stats?.completionRate >= 85 ? 'text-success' : 'text-warning'}>
            {stats?.completionRate >= 85 ? 'On Track' : 'Needs Attention'}
          </span>
        </div>
      </div>
      {/* Upcoming Deadlines */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-foreground">Upcoming Deadlines</span>
          <Icon name="Calendar" size={16} className="text-muted-foreground" />
        </div>
        
        <div className="space-y-2">
          {stats?.upcomingDeadlines?.map((deadline, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground truncate">{deadline?.title}</span>
              <span className="text-foreground font-medium ml-2">
                {new Date(deadline.date)?.toLocaleDateString('en-GB', { 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSummary;