import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingOverlay = ({ isVisible, message = 'Authenticating with Bahria University Portal...' }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-card border border-border rounded-xl p-8 shadow-elevated max-w-sm w-full mx-4">
        <div className="text-center space-y-4">
          {/* Loading Animation */}
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Icon name="Loader2" size={32} className="text-primary animate-spin" />
          </div>
          
          {/* Loading Message */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Connecting...</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {message}
            </p>
          </div>
          
          {/* Progress Steps */}
          <div className="space-y-2 text-left">
            <div className="flex items-center space-x-3 text-xs">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-muted-foreground">Verifying credentials</span>
            </div>
            <div className="flex items-center space-x-3 text-xs">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <span className="text-muted-foreground">Establishing secure connection</span>
            </div>
            <div className="flex items-center space-x-3 text-xs">
              <div className="w-2 h-2 bg-muted rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              <span className="text-muted-foreground">Initializing dashboard</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;