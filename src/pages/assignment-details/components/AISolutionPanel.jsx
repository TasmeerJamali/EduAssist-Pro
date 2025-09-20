import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AISolutionPanel = ({ solution, onRegenerate, onDownload, onExport }) => {
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [activeTab, setActiveTab] = useState('content');

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    try {
      if (onRegenerate) {
        await onRegenerate();
      }
    } catch (error) {
      console.error('Regeneration failed:', error);
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleExport = async (format) => {
    setIsExporting(true);
    try {
      if (onExport) {
        await onExport(format);
      }
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const getQualityColor = (score) => {
    if (score >= 90) return 'text-success bg-success/10';
    if (score >= 70) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const getQualityIcon = (score) => {
    if (score >= 90) return 'CheckCircle';
    if (score >= 70) return 'AlertTriangle';
    return 'XCircle';
  };

  const tabs = [
    { id: 'content', label: 'Solution Content', icon: 'FileText' },
    { id: 'analysis', label: 'AI Analysis', icon: 'Brain' },
    { id: 'validation', label: 'Quality Check', icon: 'Shield' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Sparkles" size={16} className="text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">AI Generated Solution</h3>
            <p className="text-xs text-muted-foreground">
              Generated on {solution?.generatedAt} • Quality Score: {solution?.qualityScore}%
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-md text-xs font-medium ${getQualityColor(solution?.qualityScore)}`}>
            <Icon name={getQualityIcon(solution?.qualityScore)} size={12} className="inline mr-1" />
            {solution?.qualityScore >= 90 ? 'Excellent' : solution?.qualityScore >= 70 ? 'Good' : 'Needs Review'}
          </span>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleRegenerate}
            loading={isRegenerating}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Regenerate
          </Button>
        </div>
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-smooth ${
              activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted/30'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="p-4">
        {activeTab === 'content' && (
          <div className="space-y-4">
            {/* Solution Type */}
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="FileType" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Solution Type: {solution?.type}</span>
              <span className="px-2 py-1 bg-muted rounded text-xs text-muted-foreground">
                {solution?.wordCount} words
              </span>
            </div>

            {/* Solution Content */}
            <div className="bg-muted/30 rounded-lg p-4 max-h-96 overflow-y-auto">
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-sm text-foreground leading-relaxed">
                  {solution?.content}
                </div>
              </div>
            </div>

            {/* Code Block (if applicable) */}
            {solution?.codeBlocks && solution?.codeBlocks?.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-foreground">Code Implementation</h4>
                {solution?.codeBlocks?.map((block, index) => (
                  <div key={index} className="bg-slate-900 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 bg-slate-800 text-slate-300 text-xs">
                      <span>{block?.language}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Copy"
                        className="text-slate-300 hover:text-white h-6 px-2"
                      />
                    </div>
                    <pre className="p-4 text-sm text-slate-100 overflow-x-auto">
                      <code>{block?.code}</code>
                    </pre>
                  </div>
                ))}
              </div>
            )}

            {/* References */}
            {solution?.references && solution?.references?.length > 0 && (
              <div>
                <h4 className="font-medium text-foreground mb-2">References</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {solution?.references?.map((ref, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-primary">[{index + 1}]</span>
                      <span>{ref}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Target" size={16} className="text-primary" />
                  <span className="font-medium text-foreground">Requirements Coverage</span>
                </div>
                <div className="text-2xl font-bold text-primary">{solution?.analysis?.requirementsCoverage}%</div>
                <div className="text-xs text-muted-foreground">All key points addressed</div>
              </div>

              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="BookOpen" size={16} className="text-success" />
                  <span className="font-medium text-foreground">Academic Quality</span>
                </div>
                <div className="text-2xl font-bold text-success">{solution?.analysis?.academicQuality}%</div>
                <div className="text-xs text-muted-foreground">University standard met</div>
              </div>

              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Clock" size={16} className="text-warning" />
                  <span className="font-medium text-foreground">Processing Time</span>
                </div>
                <div className="text-2xl font-bold text-warning">{solution?.analysis?.processingTime}s</div>
                <div className="text-xs text-muted-foreground">Generation completed</div>
              </div>

              <div className="p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Zap" size={16} className="text-accent" />
                  <span className="font-medium text-foreground">AI Confidence</span>
                </div>
                <div className="text-2xl font-bold text-accent">{solution?.analysis?.confidence}%</div>
                <div className="text-xs text-muted-foreground">High confidence level</div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-2">Key Insights</h4>
              <ul className="space-y-2">
                {solution?.analysis?.insights?.map((insight, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <Icon name="Lightbulb" size={16} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'validation' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3">
              {solution?.validation?.checks?.map((check, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={check?.passed ? "CheckCircle" : "XCircle"} 
                      size={16} 
                      className={check?.passed ? "text-success" : "text-error"} 
                    />
                    <span className="font-medium text-foreground">{check?.name}</span>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    check?.passed ? 'text-success bg-success/10' : 'text-error bg-error/10'
                  }`}>
                    {check?.passed ? 'Passed' : 'Failed'}
                  </span>
                </div>
              ))}
            </div>

            {solution?.validation?.suggestions?.length > 0 && (
              <div>
                <h4 className="font-medium text-foreground mb-2">Improvement Suggestions</h4>
                <ul className="space-y-2">
                  {solution?.validation?.suggestions?.map((suggestion, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm">
                      <Icon name="ArrowRight" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Actions */}
      <div className="flex items-center justify-between p-4 bg-muted/30 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Save" size={16} />
          <span>Auto-saved • Last updated {solution?.lastUpdated}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport('pdf')}
            loading={isExporting}
            iconName="FileText"
            iconPosition="left"
          >
            Export PDF
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleExport('docx')}
            loading={isExporting}
            iconName="FileText"
            iconPosition="left"
          >
            Export DOCX
          </Button>
          
          <Button
            variant="default"
            size="sm"
            onClick={onDownload}
            iconName="Download"
            iconPosition="left"
          >
            Download All
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AISolutionPanel;