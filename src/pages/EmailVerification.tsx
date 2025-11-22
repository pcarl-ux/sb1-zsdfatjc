import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, XCircle, Loader } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

export const EmailVerification: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [verificationStatus, setVerificationStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [countdown, setCountdown] = useState(3);

  const token = searchParams.get('token');
  const email = searchParams.get('email');

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setVerificationStatus('error');
        return;
      }

      try {
        // Simulate API call to verify email
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mock successful verification
        console.log('Email verified successfully for token:', token);
        setVerificationStatus('success');
        
        // Start countdown to redirect
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              navigate('/');
              return 0;
            }
            return prev - 1;
          });
        }, 1000);

        return () => clearInterval(timer);
        
      } catch (error) {
        console.error('Email verification failed:', error);
        setVerificationStatus('error');
      }
    };

    verifyEmail();
  }, [token, navigate]);

  const getContent = () => {
    switch (verificationStatus) {
      case 'loading':
        return {
          icon: <Loader className="w-16 h-16 text-amber-500 animate-spin" />,
          title: 'Verifying Your Email',
          message: 'Please wait while we verify your email address...',
          bgColor: 'bg-amber-100'
        };
      case 'success':
        return {
          icon: <CheckCircle className="w-16 h-16 text-green-500" />,
          title: 'Email Verified Successfully!',
          message: `Welcome to TrotPlanet! Your account has been verified and you'll be redirected to the home page in ${countdown} seconds.`,
          bgColor: 'bg-green-100'
        };
      case 'error':
        return {
          icon: <XCircle className="w-16 h-16 text-red-500" />,
          title: 'Verification Failed',
          message: 'The verification link is invalid or has expired. Please try signing up again or contact support.',
          bgColor: 'bg-red-100'
        };
    }
  };

  const content = getContent();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Card className="shadow-lg border-0">
          <CardContent className="p-8 text-center">
            <div className={`w-20 h-20 ${content.bgColor} rounded-full flex items-center justify-center mx-auto mb-6`}>
              {content.icon}
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              {content.title}
            </h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              {content.message}
            </p>
            
            {verificationStatus === 'success' && (
              <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <p className="text-sm text-amber-800">
                    🎉 <strong>You're all set!</strong> Start exploring authentic adventures and hidden destinations.
                  </p>
                </div>
                <Button 
                  variant="gold" 
                  className="w-full"
                  onClick={() => navigate('/')}
                >
                  Go to Home Page
                </Button>
              </div>
            )}
            
            {verificationStatus === 'error' && (
              <div className="space-y-4">
                <Button 
                  variant="gold" 
                  className="w-full"
                  onClick={() => navigate('/signup')}
                >
                  Try Again
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate('/')}
                >
                  Return to Home
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};