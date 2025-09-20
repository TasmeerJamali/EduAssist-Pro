import React from 'react';
import Icon from '../../../components/AppIcon';

const UniversityBranding = () => {
  return (
    <div className="text-center mb-8">
      {/* University Logo */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-medium">
          <Icon name="GraduationCap" size={32} color="white" />
        </div>
      </div>

      {/* University Name & App Title */}
      <div className="space-y-2 mb-6">
        <h1 className="text-2xl font-bold text-foreground">EduAssist Pro</h1>
        <p className="text-lg text-muted-foreground">Bahria University</p>
        <div className="w-16 h-0.5 bg-primary mx-auto rounded-full"></div>
      </div>

      {/* Value Proposition */}
      <div className="space-y-3 text-center">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Automated assignment detection and AI-powered solutions for seamless academic workflow
        </p>
        
        {/* Key Features */}
        <div className="flex justify-center space-x-6 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Zap" size={14} className="text-accent" />
            <span>Auto-Sync</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Brain" size={14} className="text-success" />
            <span>AI Solutions</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={14} className="text-primary" />
            <span>Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityBranding;