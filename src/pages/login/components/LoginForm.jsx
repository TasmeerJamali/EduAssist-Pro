import React, { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const LoginForm = ({ onLogin, isLoading }) => {
  const { signIn } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear specific field error
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear auth error when user starts typing
    if (authError) {
      setAuthError('');
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setAuthError('');
    
    try {
      // Try Supabase authentication first
      const { data, error } = await signIn(formData?.email, formData?.password);
      
      if (error) {
        setAuthError(error);
        setIsSubmitting(false);
        return;
      }
      
      // If successful, proceed with the original login handler
      if (data?.user) {
        await onLogin?.(formData);
      }
    } catch (error) {
      setAuthError('Login failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = (email, password) => {
    setFormData(prev => ({
      ...prev,
      email,
      password
    }));
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Welcome Back</h2>
        <p className="text-muted-foreground">
          Sign in to your EduAssist Pro account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {authError && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={16} className="text-destructive mt-0.5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-destructive">{authError}</p>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(authError)}
                  className="text-xs text-destructive/70 hover:text-destructive mt-1 underline"
                >
                  Copy error message
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            name="email"
            value={formData?.email || ''}
            onChange={handleInputChange}
            placeholder="Enter your email"
            error={errors?.email}
            disabled={isLoading || isSubmitting}
            required
          />

          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData?.password || ''}
              onChange={handleInputChange}
              placeholder="Enter your password"
              error={errors?.password}
              disabled={isLoading || isSubmitting}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-8 text-muted-foreground hover:text-foreground transition-colors"
              tabIndex={-1}
            >
              <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData?.rememberMe || false}
              onChange={handleInputChange}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
              disabled={isLoading || isSubmitting}
            />
            <span className="text-sm text-muted-foreground">Remember me</span>
          </label>

          <button
            type="button"
            className="text-sm text-primary hover:underline focus:outline-none"
            disabled={isLoading || isSubmitting}
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={isLoading || isSubmitting}
        >
          {(isLoading || isSubmitting) ? (
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Loader2" size={16} className="animate-spin" />
              <span>Signing In...</span>
            </div>
          ) : (
            'Sign In'
          )}
        </Button>
      </form>

      {/* Demo Credentials */}
      <div className="bg-muted/30 border border-border rounded-lg p-4">
        <h3 className="text-sm font-medium text-foreground mb-3 flex items-center">
          <Icon name="Key" size={14} className="mr-2" />
          Demo Credentials
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-background rounded border">
            <div className="text-xs space-y-1">
              <div className="font-medium text-foreground">Student Account</div>
              <div className="text-muted-foreground">
                student@bahria.edu.pk / BahriaEdu2024
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleDemoLogin('student@bahria.edu.pk', 'BahriaEdu2024')}
              className="text-xs text-primary hover:text-primary/80 px-2 py-1 border border-primary/20 rounded hover:bg-primary/5 transition-colors"
              disabled={isLoading || isSubmitting}
            >
              Use
            </button>
          </div>
          
          <div className="flex items-center justify-between p-2 bg-background rounded border">
            <div className="text-xs space-y-1">
              <div className="font-medium text-foreground">Instructor Account</div>
              <div className="text-muted-foreground">
                instructor@bahria.edu.pk / BahriaEdu2024
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleDemoLogin('instructor@bahria.edu.pk', 'BahriaEdu2024')}
              className="text-xs text-primary hover:text-primary/80 px-2 py-1 border border-primary/20 rounded hover:bg-primary/5 transition-colors"
              disabled={isLoading || isSubmitting}
            >
              Use
            </button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          Click "Use" to autofill credentials for demo purposes
        </p>
      </div>
    </div>
  );
};

export default LoginForm;