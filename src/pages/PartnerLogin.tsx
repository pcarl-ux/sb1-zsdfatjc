import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, Building2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader } from '../components/ui/Card';

export const PartnerLogin: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const [errors, setErrors] = useState<{email?: string; password?: string; forgotEmail?: string}>({});

  const validateSignInForm = () => {
    const newErrors: {email?: string; password?: string} = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateForgotPasswordForm = () => {
    const newErrors: {forgotEmail?: string} = {};
    
    if (!forgotEmail) {
      newErrors.forgotEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(forgotEmail)) {
      newErrors.forgotEmail = 'Please enter a valid email address';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePartnerSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateSignInForm()) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call for partner authentication
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock partner authentication - check if it's a registered partner
      const isValidPartner = true; // Mock: assume valid partner credentials
      
      if (isValidPartner) {
        console.log('Partner signing in with:', email, password);
        // Redirect to vendor dashboard
        navigate('/vendor');
      } else {
        setErrors({ email: 'Invalid partner credentials or account not found' });
      }
      
    } catch (error) {
      console.error('Partner sign in error:', error);
      setErrors({ email: 'Invalid email or password' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForgotPasswordForm()) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call to check if partner email exists and send reset link
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock email validation - in real app, this would check against partner database
      const partnerEmailExists = true; // Mock: assume partner email exists
      
      if (partnerEmailExists) {
        console.log('Sending partner password reset email to:', forgotEmail);
        setResetEmailSent(true);
      } else {
        setErrors({ forgotEmail: 'No partner account found with this email address' });
      }
      
    } catch (error) {
      console.error('Partner forgot password error:', error);
      setErrors({ forgotEmail: 'Something went wrong. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  if (resetEmailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <Card className="shadow-lg border-0">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Check Your Email
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                We've sent a password reset link to <strong>{forgotEmail}</strong>. 
                Click the link in your email to reset your partner account password.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-amber-800">
                  <strong>Didn't receive the email?</strong> Check your spam folder or 
                  <button 
                    className="text-amber-600 hover:text-amber-700 underline ml-1"
                    onClick={() => {
                      setResetEmailSent(false);
                      setForgotEmail('');
                    }}
                  >
                    try again
                  </button>
                </p>
              </div>
              <div className="space-y-3">
                <Button 
                  variant="gold" 
                  className="w-full"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setResetEmailSent(false);
                    setForgotEmail('');
                  }}
                >
                  Back to Partner Login
                </Button>
                <Link to="/">
                  <Button variant="outline" className="w-full">
                    Return to Home
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <Link to="/" className="inline-block">
              <h1 className="text-3xl font-bold text-slate-900">
                <span className="text-amber-500">trot</span>planet
              </h1>
              <p className="text-sm text-slate-500 -mt-1">Partner Portal</p>
            </Link>
          </div>

          <Card className="shadow-lg border-0">
            <CardHeader className="text-center pb-4">
              <button
                onClick={() => setShowForgotPassword(false)}
                className="flex items-center text-slate-600 hover:text-slate-900 mb-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Partner Login
              </button>
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-6 h-6 text-amber-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Reset Partner Password
              </h2>
              <p className="text-slate-600">
                Enter your partner account email address and we'll send you a link to reset your password
              </p>
            </CardHeader>

            <CardContent className="p-6 pt-0">
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <Input
                  label="Partner Email Address"
                  type="email"
                  placeholder="Enter your partner account email"
                  icon={<Mail className="w-5 h-5" />}
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  error={errors.forgotEmail}
                  required
                />

                <Button
                  type="submit"
                  variant="gold"
                  className="w-full h-12"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending Reset Link...
                    </div>
                  ) : (
                    'Send Reset Link'
                  )}
                </Button>
              </form>

              <div className="text-center mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-600">
                  Remember your password?{' '}
                  <button 
                    onClick={() => setShowForgotPassword(false)}
                    className="text-amber-600 hover:text-amber-700 font-medium"
                  >
                    Partner Login
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <h1 className="text-3xl font-bold text-slate-900">
              <span className="text-amber-500">trot</span>planet
            </h1>
            <p className="text-sm text-slate-500 -mt-1">Partner Portal</p>
          </Link>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader className="text-center pb-4">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-6 h-6 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Partner Login
            </h2>
            <p className="text-slate-600">
              Sign in to your partner account to manage your tours and bookings
            </p>
          </CardHeader>

          <CardContent className="p-6 pt-0">
            <form onSubmit={handlePartnerSignIn} className="space-y-4">
              <Input
                label="Partner Email Address"
                type="email"
                placeholder="Enter your partner account email"
                icon={<Mail className="w-5 h-5" />}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                required
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  icon={<Lock className="w-5 h-5" />}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-9 text-slate-400 hover:text-slate-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-slate-300 text-amber-500 focus:ring-amber-500" />
                  <span className="ml-2 text-sm text-slate-600">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-sm text-amber-600 hover:text-amber-700"
                >
                  Forgot password?
                </button>
              </div>

              <Button
                type="submit"
                variant="gold"
                className="w-full h-12"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Signing In...
                  </div>
                ) : (
                  'Sign In to Dashboard'
                )}
              </Button>
            </form>

            {/* Partner Registration Info */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-amber-800 mb-2">New Partner?</h4>
                <p className="text-sm text-amber-700 mb-3">
                  Join our network of verified tour operators and start offering authentic experiences to travelers worldwide. One-time onboarding fee applies.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-amber-300 text-amber-700 hover:bg-amber-100"
                  onClick={() => navigate('/partner-onboarding')}
                >
                  Apply to Become a Partner
                </Button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-800 mb-2">Training for Operating Tours (TrOT) Program</h4>
                <p className="text-sm text-blue-700 mb-3">
                  Get certified and learn best practices for tour operations. Enhance your skills and provide exceptional experiences.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-blue-300 text-blue-700 hover:bg-blue-100"
                  onClick={() => navigate('/trot-program')}
                >
                  Sign Up for the TrOT Program
                </Button>
              </div>
            </div>

            {/* Customer Login Link */}
            <div className="text-center mt-6 pt-6 border-t border-slate-200">
              <p className="text-sm text-slate-600">
                Looking for customer login?{' '}
                <Link to="/signin" className="text-amber-600 hover:text-amber-700 font-medium">
                  Customer Sign In
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};