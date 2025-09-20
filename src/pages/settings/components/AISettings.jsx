import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const AISettings = () => {
  const [settings, setSettings] = useState({
    qualityThreshold: 'high',
    outputFormat: 'comprehensive',
    processingPriority: 'balanced',
    enableProofing: true,
    includeReferences: true,
    customInstructions: true,
    plagiarismCheck: true,
    multiLanguageSupport: false
  });

  const [aiStats, setAiStats] = useState({
    totalProcessed: 127,
    successRate: 94,
    averageTime: 2.3,
    qualityScore: 4.2
  });

  const [isLoading, setIsLoading] = useState(false);

  const qualityThresholdOptions = [
    { value: 'basic', label: 'Basic Quality', description: 'Fast processing, standard output' },
    { value: 'high', label: 'High Quality', description: 'Balanced speed and quality (recommended)' },
    { value: 'premium', label: 'Premium Quality', description: 'Maximum quality, slower processing' }
  ];

  const outputFormatOptions = [
    { value: 'concise', label: 'Concise', description: 'Brief, to-the-point solutions' },
    { value: 'comprehensive', label: 'Comprehensive', description: 'Detailed explanations and examples' },
    { value: 'academic', label: 'Academic Style', description: 'Formal academic writing style' },
    { value: 'custom', label: 'Custom Format', description: 'User-defined formatting preferences' }
  ];

  const processingPriorityOptions = [
    { value: 'speed', label: 'Speed Priority', description: 'Fastest processing, may sacrifice some quality' },
    { value: 'balanced', label: 'Balanced', description: 'Optimal balance of speed and quality' },
    { value: 'quality', label: 'Quality Priority', description: 'Best quality output, slower processing' }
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

  const handleTestAI = () => {
    // Simulate AI test
    alert('AI test completed successfully! Processing capabilities verified.');
  };

  return (
    <div className="space-y-6">
      {/* AI Performance Stats */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">AI Performance Overview</h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Target" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">Processed</span>
            </div>
            <p className="text-xl font-bold text-foreground">{aiStats?.totalProcessed}</p>
            <p className="text-xs text-muted-foreground">Total assignments</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm font-medium text-foreground">Success Rate</span>
            </div>
            <p className="text-xl font-bold text-foreground">{aiStats?.successRate}%</p>
            <p className="text-xs text-muted-foreground">Completion rate</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Clock" size={16} className="text-warning" />
              <span className="text-sm font-medium text-foreground">Avg Time</span>
            </div>
            <p className="text-xl font-bold text-foreground">{aiStats?.averageTime}m</p>
            <p className="text-xs text-muted-foreground">Per assignment</p>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Star" size={16} className="text-yellow-500" />
              <span className="text-sm font-medium text-foreground">Quality</span>
            </div>
            <p className="text-xl font-bold text-foreground">{aiStats?.qualityScore}/5</p>
            <p className="text-xs text-muted-foreground">Average rating</p>
          </div>
        </div>
      </div>
      {/* Processing Settings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Processing Configuration</h3>
        
        <div className="space-y-4">
          <Select
            label="Quality Threshold"
            description="Set the minimum quality standard for AI-generated solutions"
            options={qualityThresholdOptions}
            value={settings?.qualityThreshold}
            onChange={(value) => handleSettingChange('qualityThreshold', value)}
            className="mb-4"
          />

          <Select
            label="Output Format"
            description="Choose the style and format of generated solutions"
            options={outputFormatOptions}
            value={settings?.outputFormat}
            onChange={(value) => handleSettingChange('outputFormat', value)}
            className="mb-4"
          />

          <Select
            label="Processing Priority"
            description="Balance between processing speed and output quality"
            options={processingPriorityOptions}
            value={settings?.processingPriority}
            onChange={(value) => handleSettingChange('processingPriority', value)}
            className="mb-4"
          />
        </div>

        {settings?.qualityThreshold === 'premium' && (
          <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Crown" size={16} className="text-primary mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-primary">Premium Quality Mode</p>
                <p className="text-muted-foreground mt-1">
                  This mode uses advanced AI models for highest quality output. 
                  Processing time may be 2-3x longer than standard mode.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Solution Features */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Solution Features</h3>
        
        <div className="space-y-4">
          <Checkbox
            label="Enable proofreading"
            description="Automatically proofread and correct grammar in generated solutions"
            checked={settings?.enableProofing}
            onChange={(e) => handleSettingChange('enableProofing', e?.target?.checked)}
          />

          <Checkbox
            label="Include references"
            description="Add relevant academic references and citations to solutions"
            checked={settings?.includeReferences}
            onChange={(e) => handleSettingChange('includeReferences', e?.target?.checked)}
          />

          <Checkbox
            label="Custom instructions"
            description="Allow custom instructions for specific assignment requirements"
            checked={settings?.customInstructions}
            onChange={(e) => handleSettingChange('customInstructions', e?.target?.checked)}
          />

          <Checkbox
            label="Plagiarism checking"
            description="Verify originality of generated content before delivery"
            checked={settings?.plagiarismCheck}
            onChange={(e) => handleSettingChange('plagiarismCheck', e?.target?.checked)}
          />

          <Checkbox
            label="Multi-language support"
            description="Generate solutions in languages other than English (beta feature)"
            checked={settings?.multiLanguageSupport}
            onChange={(e) => handleSettingChange('multiLanguageSupport', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Assignment Types */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Supported Assignment Types</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { type: 'Essays & Reports', icon: 'FileText', status: 'Excellent', color: 'text-success' },
            { type: 'Coding Assignments', icon: 'Code', status: 'Excellent', color: 'text-success' },
            { type: 'Mathematical Problems', icon: 'Calculator', status: 'Very Good', color: 'text-primary' },
            { type: 'Research Papers', icon: 'Search', status: 'Excellent', color: 'text-success' },
            { type: 'Presentations', icon: 'Presentation', status: 'Good', color: 'text-warning' },
            { type: 'Lab Reports', icon: 'Flask', status: 'Very Good', color: 'text-primary' }
          ]?.map((assignmentType) => (
            <div key={assignmentType?.type} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name={assignmentType?.icon} size={16} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{assignmentType?.type}</span>
              </div>
              <span className={`text-xs font-medium ${assignmentType?.color}`}>
                {assignmentType?.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* AI Model Information */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">AI Model Information</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">Text Generation Model</span>
            </div>
            <span className="text-xs text-success">Active</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">Code Generation Model</span>
            </div>
            <span className="text-xs text-success">Active</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-warning rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-foreground">Mathematical Solver</span>
            </div>
            <span className="text-xs text-warning">Updating</span>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <Button
          variant="outline"
          onClick={handleTestAI}
          iconName="Zap"
          iconPosition="left"
        >
          Test AI Capabilities
        </Button>

        <Button
          variant="default"
          onClick={handleSaveSettings}
          loading={isLoading}
          iconName="Save"
          iconPosition="left"
        >
          Save AI Settings
        </Button>
      </div>
    </div>
  );
};

export default AISettings;