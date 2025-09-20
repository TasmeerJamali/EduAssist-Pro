import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoginForm from './components/LoginForm';
import UniversityBranding from './components/UniversityBranding';
import SecurityBadges from './components/SecurityBadges';
import LoadingOverlay from './components/LoadingOverlay';

const LoginPage = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  useEffect(() => {
    // Check if user is already authenticated
    if (user && !authLoading) {
      navigate('/dashboard');
      return;
    }

    // Set page title
    document.title = 'Login - EduAssist Pro | Bahria University';
  }, [user, authLoading, navigate]);

  const handleLogin = async (formData) => {
    setIsLoading(true);
    
    try {
      // Simulate authentication process with realistic steps
      setLoadingMessage('Connecting to Bahria University Portal...');
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setLoadingMessage('Verifying student credentials...');
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      setLoadingMessage('Initializing assignment scanner...');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLoadingMessage('Setting up dashboard...');
      await new Promise(resolve => setTimeout(resolve, 800));

      // Navigate to dashboard (auth context will handle the rest)
      navigate('/dashboard');
      
    } catch (error) {
      console.error('Login failed:', error);
      setLoadingMessage('');
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading while checking auth state
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Loading Overlay */}
      <LoadingOverlay isVisible={isLoading} message={loadingMessage} />
      {/* Main Content */}
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Background Card */}
          <div className="bg-card border border-border rounded-2xl shadow-elevated p-8">
            {/* University Branding */}
            <UniversityBranding />
            
            {/* Login Form */}
            <LoginForm onLogin={handleLogin} isLoading={isLoading} />
            
            {/* Security Badges */}
            <SecurityBadges />
          </div>
          
          {/* Footer */}
          <div className="text-center mt-6 space-y-2">
            <p className="text-xs text-muted-foreground">
              © {new Date()?.getFullYear()} EduAssist Pro. All rights reserved.
            </p>
            <div className="flex justify-center space-x-4 text-xs">
              <button className="text-muted-foreground hover:text-foreground transition-smooth">
                Privacy Policy
              </button>
              <span className="text-muted-foreground">•</span>
              <button className="text-muted-foreground hover:text-foreground transition-smooth">
                Terms of Service
              </button>
              <span className="text-muted-foreground">•</span>
              <button className="text-muted-foreground hover:text-foreground transition-smooth">
                Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;