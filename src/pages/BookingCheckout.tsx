import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  CreditCard, 
  Calendar,
  Users,
  MapPin,
  Clock,
  Shield,
  CheckCircle,
  AlertCircle,
  Download,
  Mail,
  Phone,
  User,
  Globe
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { allTours } from '../data/mockData';

interface BookingData {
  tourId: string;
  date: string;
  travelers: number;
  totalAmount: number;
}

interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  specialRequests?: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
  available: boolean;
}

export const BookingCheckout: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'Philippines'
  });
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Get booking data from URL params
  const bookingData: BookingData = {
    tourId: id || '',
    date: searchParams.get('date') || '',
    travelers: parseInt(searchParams.get('travelers') || '1'),
    totalAmount: parseInt(searchParams.get('total') || '0')
  };

  // Find the tour
  const tour = allTours.find(t => t.id === bookingData.tourId);

  // Payment methods based on location
  const paymentMethods: PaymentMethod[] = [
    {
      id: 'stripe',
      name: 'Credit/Debit Card',
      icon: '💳',
      description: 'Visa, Mastercard, American Express',
      available: true
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: '🅿️',
      description: 'Pay with your PayPal account',
      available: true
    },
    {
      id: 'alipay',
      name: 'AliPay',
      icon: '🇨🇳',
      description: 'Pay with AliPay',
      available: true
    },
    {
      id: 'gcash',
      name: 'GCash',
      icon: '💙',
      description: 'Philippines mobile wallet',
      available: customerInfo.country === 'Philippines'
    },
    {
      id: 'maya',
      name: 'Maya (PayMaya)',
      icon: '🟢',
      description: 'Philippines digital wallet',
      available: customerInfo.country === 'Philippines'
    }
  ];

  const availablePaymentMethods = paymentMethods.filter(method => method.available);

  useEffect(() => {
    if (!tour || !bookingData.date || !bookingData.travelers) {
      navigate('/experience');
    }
  }, [tour, bookingData, navigate]);

  const validateCustomerInfo = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!customerInfo.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!customerInfo.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!customerInfo.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(customerInfo.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!customerInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCustomerInfoSubmit = () => {
    if (validateCustomerInfo()) {
      setCurrentStep(2);
    }
  };

  const handlePayment = async () => {
    if (!selectedPaymentMethod) {
      setErrors({ payment: 'Please select a payment method' });
      return;
    }

    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Generate booking ID
      const bookingId = 'TRP' + Date.now().toString().slice(-8);
      
      // Redirect to voucher page with booking details
      navigate(`/booking-voucher?bookingId=${bookingId}&tourId=${bookingData.tourId}&date=${bookingData.date}&travelers=${bookingData.travelers}&total=${bookingData.totalAmount}&customerName=${encodeURIComponent(customerInfo.firstName + ' ' + customerInfo.lastName)}&email=${encodeURIComponent(customerInfo.email)}`);
      
    } catch (error) {
      console.error('Payment error:', error);
      setErrors({ payment: 'Payment failed. Please try again.' });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!tour) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Tour Not Found</h2>
          <Button onClick={() => navigate('/experience')} variant="gold">
            Browse Tours
          </Button>
        </div>
      </div>
    );
  }

  const steps = [
    { number: 1, title: 'Customer Information', active: currentStep === 1, completed: currentStep > 1 },
    { number: 2, title: 'Payment', active: currentStep === 2, completed: currentStep > 2 },
    { number: 3, title: 'Confirmation', active: currentStep === 3, completed: false }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>
            <h1 className="text-lg font-semibold text-slate-900">Secure Checkout</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  step.completed 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : step.active 
                      ? 'bg-amber-500 border-amber-500 text-white' 
                      : 'bg-white border-slate-300 text-slate-500'
                }`}>
                  {step.completed ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.number}</span>
                  )}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  step.active ? 'text-amber-600' : step.completed ? 'text-green-600' : 'text-slate-500'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 ml-4 ${
                    step.completed ? 'bg-green-500' : 'bg-slate-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Customer Information</h2>
                  <p className="text-slate-600">Please provide your details for the booking</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      placeholder="Enter your first name"
                      icon={<User className="w-5 h-5" />}
                      value={customerInfo.firstName}
                      onChange={(e) => setCustomerInfo({...customerInfo, firstName: e.target.value})}
                      error={errors.firstName}
                      required
                    />
                    <Input
                      label="Last Name"
                      placeholder="Enter your last name"
                      icon={<User className="w-5 h-5" />}
                      value={customerInfo.lastName}
                      onChange={(e) => setCustomerInfo({...customerInfo, lastName: e.target.value})}
                      error={errors.lastName}
                      required
                    />
                  </div>
                  
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email address"
                    icon={<Mail className="w-5 h-5" />}
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                    error={errors.email}
                    required
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Phone Number"
                      type="tel"
                      placeholder="Enter your phone number"
                      icon={<Phone className="w-5 h-5" />}
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                      error={errors.phone}
                      required
                    />
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Country
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <select
                          value={customerInfo.country}
                          onChange={(e) => setCustomerInfo({...customerInfo, country: e.target.value})}
                          className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        >
                          <option value="Philippines">Philippines</option>
                          <option value="Singapore">Singapore</option>
                          <option value="Malaysia">Malaysia</option>
                          <option value="Thailand">Thailand</option>
                          <option value="Vietnam">Vietnam</option>
                          <option value="Indonesia">Indonesia</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      placeholder="Any dietary restrictions, accessibility needs, or special requests..."
                      value={customerInfo.specialRequests || ''}
                      onChange={(e) => setCustomerInfo({...customerInfo, specialRequests: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      rows={3}
                    />
                  </div>
                  
                  <Button variant="gold" className="w-full" onClick={handleCustomerInfoSubmit}>
                    Continue to Payment
                  </Button>
                </CardContent>
              </Card>
            )}

            {currentStep === 2 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Payment Method</h2>
                  <p className="text-slate-600">Choose your preferred payment method</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {availablePaymentMethods.map((method) => (
                      <div
                        key={method.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-all ${
                          selectedPaymentMethod === method.id
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                        onClick={() => setSelectedPaymentMethod(method.id)}
                      >
                        <div className="flex items-center">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={selectedPaymentMethod === method.id}
                            onChange={() => setSelectedPaymentMethod(method.id)}
                            className="mr-3"
                          />
                          <div className="text-2xl mr-3">{method.icon}</div>
                          <div className="flex-1">
                            <h3 className="font-medium text-slate-900">{method.name}</h3>
                            <p className="text-sm text-slate-600">{method.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {errors.payment && (
                    <div className="flex items-center text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4 mr-2" />
                      {errors.payment}
                    </div>
                  )}
                  
                  <div className="bg-slate-50 rounded-lg p-4">
                    <div className="flex items-center text-sm text-slate-600 mb-2">
                      <Shield className="w-4 h-4 mr-2" />
                      Your payment is secured with 256-bit SSL encryption
                    </div>
                    <p className="text-xs text-slate-500">
                      We never store your payment information. All transactions are processed securely through our certified payment partners.
                    </p>
                  </div>
                  
                  <div className="flex space-x-4">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setCurrentStep(1)}
                    >
                      Back
                    </Button>
                    <Button 
                      variant="gold" 
                      className="flex-1"
                      onClick={handlePayment}
                      disabled={isProcessing || !selectedPaymentMethod}
                    >
                      {isProcessing ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Processing...
                        </div>
                      ) : (
                        <>
                          <CreditCard className="w-4 h-4 mr-2" />
                          Pay ${bookingData.totalAmount}
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold text-slate-900">Booking Summary</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <img
                      src={tour.imageUrls[0]}
                      alt={tour.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900 text-sm line-clamp-2">
                        {tour.title}
                      </h4>
                      <div className="flex items-center text-xs text-slate-500 mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {tour.destination.name}
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-200 pt-4 space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-slate-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        Date
                      </div>
                      <span className="font-medium text-slate-900">
                        {new Date(bookingData.date).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-slate-600">
                        <Users className="w-4 h-4 mr-2" />
                        Travelers
                      </div>
                      <span className="font-medium text-slate-900">
                        {bookingData.travelers} {bookingData.travelers === 1 ? 'person' : 'people'}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-slate-600">
                        <Clock className="w-4 h-4 mr-2" />
                        Duration
                      </div>
                      <span className="font-medium text-slate-900">
                        {tour.duration} days
                      </span>
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-200 pt-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-slate-600">
                        ${tour.price.base} × {bookingData.travelers} travelers
                      </span>
                      <span className="text-slate-900">
                        ${tour.price.base * bookingData.travelers}
                      </span>
                    </div>
                    <div className="flex items-center justify-between font-semibold text-lg">
                      <span className="text-slate-900">Total</span>
                      <span className="text-slate-900">${bookingData.totalAmount}</span>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center text-sm text-green-800">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Free cancellation up to 24 hours before departure
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};