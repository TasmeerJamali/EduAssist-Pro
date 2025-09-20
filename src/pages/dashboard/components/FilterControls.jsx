import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterControls = ({ filters, onFilterChange, onClearFilters }) => {
  const courseStatusOptions = [
    { value: 'all', label: 'All Courses', count: filters?.totalCourses },
    { value: 'active', label: 'Active', count: filters?.activeCourses },
    { value: 'completed', label: 'Completed', count: filters?.completedCourses },
    { value: 'overdue', label: 'Has Overdue', count: filters?.overdueCourses }
  ];

  const assignmentTypeOptions = [
    { value: 'all', label: 'All Types', icon: 'FileText' },
    { value: 'essay', label: 'Essays', icon: 'PenTool' },
    { value: 'coding', label: 'Coding', icon: 'Code' },
    { value: 'report', label: 'Reports', icon: 'FileBarChart' },
    { value: 'presentation', label: 'Presentations', icon: 'Presentation' },
    { value: 'quiz', label: 'Quizzes', icon: 'HelpCircle' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Recently Updated', icon: 'Clock' },
    { value: 'alphabetical', label: 'Alphabetical', icon: 'ArrowUpDown' },
    { value: 'progress', label: 'Progress', icon: 'TrendingUp' },
    { value: 'urgent', label: 'Most Urgent', icon: 'AlertTriangle' }
  ];

  const hasActiveFilters = filters?.courseStatus !== 'all' || 
                          filters?.assignmentType !== 'all' || 
                          filters?.sortBy !== 'recent';

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-subtle mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Course Status Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <label className="text-sm font-medium text-foreground">Course Status:</label>
          <div className="flex flex-wrap gap-2">
            {courseStatusOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => onFilterChange('courseStatus', option?.value)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-smooth flex items-center space-x-2 ${
                  filters?.courseStatus === option?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }`}
              >
                <span>{option?.label}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  filters?.courseStatus === option?.value
                    ? 'bg-primary-foreground/20 text-primary-foreground'
                    : 'bg-background text-muted-foreground'
                }`}>
                  {option?.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Assignment Type Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <label className="text-sm font-medium text-foreground">Type:</label>
          <div className="flex flex-wrap gap-2">
            {assignmentTypeOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => onFilterChange('assignmentType', option?.value)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-smooth flex items-center space-x-2 ${
                  filters?.assignmentType === option?.value
                    ? 'bg-secondary text-secondary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }`}
              >
                <Icon name={option?.icon} size={14} />
                <span className="hidden sm:inline">{option?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <label className="text-sm font-medium text-foreground">Sort:</label>
          <div className="flex flex-wrap gap-2">
            {sortOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => onFilterChange('sortBy', option?.value)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-smooth flex items-center space-x-2 ${
                  filters?.sortBy === option?.value
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }`}
              >
                <Icon name={option?.icon} size={14} />
                <span className="hidden sm:inline">{option?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="flex items-center space-x-2 self-start sm:self-auto"
          >
            <Icon name="X" size={14} />
            <span>Clear Filters</span>
          </Button>
        )}
      </div>
      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Filter" size={14} />
            <span>Active filters:</span>
            <div className="flex flex-wrap gap-2">
              {filters?.courseStatus !== 'all' && (
                <span className="px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                  Status: {courseStatusOptions?.find(o => o?.value === filters?.courseStatus)?.label}
                </span>
              )}
              {filters?.assignmentType !== 'all' && (
                <span className="px-2 py-1 bg-secondary/10 text-secondary rounded-md text-xs">
                  Type: {assignmentTypeOptions?.find(o => o?.value === filters?.assignmentType)?.label}
                </span>
              )}
              {filters?.sortBy !== 'recent' && (
                <span className="px-2 py-1 bg-accent/10 text-accent rounded-md text-xs">
                  Sort: {sortOptions?.find(o => o?.value === filters?.sortBy)?.label}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterControls;