import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AssignmentRequirements = ({ assignment }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="FileText" size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Assignment Requirements</h3>
            <p className="text-xs text-muted-foreground">Extracted from uploaded documents</p>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleExpanded}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
        >
          {isExpanded ? 'Collapse' : 'Expand'}
        </Button>
      </div>
      {/* Content */}
      {isExpanded && (
        <div className="p-4 space-y-4">
          {/* Assignment Description */}
          <div>
            <h4 className="font-medium text-foreground mb-2">Description</h4>
            <div className="text-sm text-muted-foreground leading-relaxed bg-muted/30 p-3 rounded-lg">
              {assignment?.description}
            </div>
          </div>

          {/* Requirements List */}
          <div>
            <h4 className="font-medium text-foreground mb-2">Key Requirements</h4>
            <ul className="space-y-2">
              {assignment?.requirements?.map((req, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <Icon name="CheckCircle2" size={16} className="text-success mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Submission Guidelines */}
          <div>
            <h4 className="font-medium text-foreground mb-2">Submission Guidelines</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="FileType" size={16} className="text-muted-foreground" />
                <span className="text-muted-foreground">Format: {assignment?.submissionFormat}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="HardDrive" size={16} className="text-muted-foreground" />
                <span className="text-muted-foreground">Max Size: {assignment?.maxFileSize}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="FileText" size={16} className="text-muted-foreground" />
                <span className="text-muted-foreground">Pages: {assignment?.pageLimit}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="Users" size={16} className="text-muted-foreground" />
                <span className="text-muted-foreground">Type: {assignment?.submissionType}</span>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          {assignment?.additionalNotes && (
            <div>
              <h4 className="font-medium text-foreground mb-2">Additional Notes</h4>
              <div className="text-sm text-muted-foreground bg-warning/10 border border-warning/20 p-3 rounded-lg">
                <Icon name="AlertTriangle" size={16} className="text-warning inline mr-2" />
                {assignment?.additionalNotes}
              </div>
            </div>
          )}

          {/* Grading Criteria */}
          <div>
            <h4 className="font-medium text-foreground mb-2">Grading Criteria</h4>
            <div className="space-y-2">
              {assignment?.gradingCriteria?.map((criteria, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                  <span className="text-sm text-muted-foreground">{criteria?.criterion}</span>
                  <span className="text-sm font-medium text-foreground">{criteria?.weight}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentRequirements;