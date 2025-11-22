import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, Mail, Phone, FileText, CreditCard } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const PartnerOnboardingSuccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Welcome to TrotPlanet Partners!
          </h1>
          <p className="text-xl text-green-100 mb-2">
            Your onboarding application has been submitted successfully
          </p>
          <p className="text-green-200">
            Application ID: <span className="font-mono font-semibold">TRP-PARTNER-{Date.now().toString().slice(-8)}</span>
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Payment Confirmation */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <CreditCard className="w-6 h-6 text-green-500 mr-3" />
                  <h2 className="text-xl font-semibold text-slate-900">Payment Processed</h2>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center text-green-800 mb-2">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <span className="font-medium">Onboarding fee payment successful</span>
                  </div>
                  <p className="text-sm text-green-700">
                    Your payment of $299 has been processed and held in escrow. This fee covers account setup, 
                    verification, and first month of platform access.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-600">Transaction ID:</span>
                    <div className="font-mono font-medium">ESC-{Date.now().toString().slice(-10)}</div>
                  </div>
                  <div>
                    <span className="text-slate-600">Payment Method:</span>
                    <div className="font-medium">Credit Card ****1234</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Next Steps */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">What Happens Next?</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-sm font-semibold text-amber-600">1</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 mb-1">Document Review</h3>
                      <p className="text-slate-600 text-sm">
                        Our team will review your submitted documents and business information. 
                        This typically takes 2-3 business days.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-sm font-semibold text-amber-600">2</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 mb-1">Account Verification</h3>
                      <p className="text-slate-600 text-sm">
                        We'll verify your business registration, insurance, and banking details 
                        to ensure compliance with our partner standards.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-sm font-semibold text-amber-600">3</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 mb-1">Account Activation</h3>
                      <p className="text-slate-600 text-sm">
                        Once approved, you'll receive login credentials and access to your 
                        partner dashboard to start listing your tours.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-sm font-semibold text-amber-600">4</span>
                    </div>
                    <div>
                      <h3 className="font-medium text-slate-900 mb-1">Onboarding Support</h3>
                      <p className="text-slate-600 text-sm">
                        Our partner success team will help you set up your first tours and 
                        optimize your listings for maximum bookings.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Important Information */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-slate-900 mb-4">Important Information</h2>
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-800 mb-2">Email Confirmation</h4>
                    <p className="text-sm text-blue-700">
                      We've sent a detailed confirmation email with your application details 
                      and next steps to your registered email address.
                    </p>
                  </div>
                  
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <h4 className="font-medium text-amber-800 mb-2">Review Timeline</h4>
                    <p className="text-sm text-amber-700">
                      The review process typically takes 2-5 business days. We may contact you 
                      if additional information or documentation is required.
                    </p>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-medium text-green-800 mb-2">Escrow Protection</h4>
                    <p className="text-sm text-green-700">
                      Your onboarding fee is held in escrow and will be applied to your account 
                      upon approval. If your application is rejected, you'll receive a full refund.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Status Card */}
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Application Status</h3>
                <Badge variant="warning" className="mb-4">Under Review</Badge>
                <p className="text-sm text-slate-600">
                  Expected completion: 2-3 business days
                </p>
              </CardContent>
            </Card>

            {/* Contact Support */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Need Assistance?</h3>
                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Mail className="w-4 h-4 text-slate-500 mr-3" />
                    <div>
                      <div className="font-medium">Email Support</div>
                      <div className="text-slate-600">partners@trotplanet.com</div>
                    </div>
                  </div>
                  <div className="flex items-center text-sm">
                    <Phone className="w-4 h-4 text-slate-500 mr-3" />
                    <div>
                      <div className="font-medium">Phone Support</div>
                      <div className="text-slate-600">+63 912 345 6789</div>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Contact Support
                </Button>
              </CardContent>
            </Card>

            {/* Resources */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Helpful Resources</h3>
                <div className="space-y-3">
                  <a href="#" className="flex items-center text-sm text-slate-600 hover:text-amber-600 transition-colors">
                    <FileText className="w-4 h-4 mr-2" />
                    Partner Guidelines
                  </a>
                  <a href="#" className="flex items-center text-sm text-slate-600 hover:text-amber-600 transition-colors">
                    <FileText className="w-4 h-4 mr-2" />
                    Tour Listing Best Practices
                  </a>
                  <a href="#" className="flex items-center text-sm text-slate-600 hover:text-amber-600 transition-colors">
                    <FileText className="w-4 h-4 mr-2" />
                    Payment & Commission FAQ
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
          <Button variant="outline" onClick={() => navigate('/')}>
            Return to Home
          </Button>
          <Button variant="gold" onClick={() => navigate('/partner-login')}>
            Go to Partner Login
          </Button>
        </div>
      </div>
    </div>
  );
};