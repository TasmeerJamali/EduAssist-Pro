import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      label: 'SSL Encrypted',
      description: 'End-to-end encryption'
    },
    {
      icon: 'Lock',
      label: 'Portal Secure',
      description: 'University authentication'
    },
    {
      icon: 'Eye',
      label: 'Privacy Protected',
      description: 'Data stays private'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="text-center mb-4">
        <p className="text-xs text-muted-foreground font-medium">
          Trusted by 10,000+ Bahria University Students
        </p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="text-center">
            <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name={feature?.icon} size={16} className="text-muted-foreground" />
            </div>
            <div className="text-xs font-medium text-foreground mb-1">
              {feature?.label}
            </div>
            <div className="text-xs text-muted-foreground leading-tight">
              {feature?.description}
            </div>
          </div>
        ))}
      </div>
      {/* Academic Integrity Notice */}
      <div className="mt-6 p-3 bg-muted/50 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary flex-shrink-0 mt-0.5" />
          <div className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Academic Integrity:</strong> This tool assists with assignment management and provides study support. Always follow your course guidelines and university policies.
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityBadges;