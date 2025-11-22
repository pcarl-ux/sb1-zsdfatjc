import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Building2, 
  CreditCard, 
  FileText, 
  Shield, 
  CheckCircle,
  AlertCircle,
  Upload,
  DollarSign,
  Star,
  Users,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { getCountriesByContinent } from '../data/countries';

interface OnboardingData {
  businessName: string;
  contactEmail: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  businessType: 'individual' | 'company' | 'non_profit';
  registrationNumber: string;
  taxId: string;
  address: {
    street: string;
    buildingName?: string;
    city: string;
    state: string;
    continent: string;
    country: string;
    postalCode: string;
  };
  bankAccount: {
    accountHolderName: string;
    accountNumber: string;
    routingNumber: string;
    bankName: string;
    gcashMobileNumber: string;
    gcashAccountName: string;
    gcashMobileNumber2?: string;
    gcashAccountName2?: string;
  };
  subscriptionPlan: 'basic' | 'premium' | 'enterprise';
  documents: {
    businessLicense?: File | null;
    tourismAccreditation?: File | null;
    businessPermit?: File | null;
    taxCertificate?: File | null;
  };
}

const philippineProvinces = [
  'Abra', 'Agusan del Norte', 'Agusan del Sur', 'Aklan', 'Albay', 'Antique', 'Apayao', 'Aurora',
  'Basilan', 'Bataan', 'Batanes', 'Batangas', 'Benguet', 'Biliran', 'Bohol', 'Bukidnon', 'Bulacan',
  'Cagayan', 'Camarines Norte', 'Camarines Sur', 'Camiguin', 'Capiz', 'Catandranes', 'Cavite', 'Cebu',
  'Cotabato', 'Davao de Oro', 'Davao del Norte', 'Davao del Sur', 'Davao Occidental', 'Davao Oriental',
  'Dinagat Islands', 'Eastern Samar', 'Guimaras', 'Ifugao', 'Ilocos Norte', 'Ilocos Sur', 'Iloilo',
  'Isabela', 'Kalinga', 'La Union', 'Laguna', 'Lanao del Norte', 'Lanao del Sur', 'Leyte',
  'Maguindanao', 'Marinduque', 'Masbate', 'Metro Manila', 'Misamis Occidental', 'Misamis Oriental', 'Mountain Province',
  'Negros Occidental', 'Negros Oriental', 'Northern Samar', 'Nueva Ecija', 'Nueva Vizcaya', 'Occidental Mindoro', 'Oriental Mindoro',
  'Palawan', 'Pampanga', 'Pangasinan', 'Quezon', 'Quirino', 'Rizal', 'Romblon',
  'Samar', 'Sarangani', 'Siquijor', 'Sorsogon', 'South Cotabato', 'Southern Leyte', 'Sultan Kudarat',
  'Sulu', 'Surigao del Norte', 'Surigao del Sur', 'Tarlac', 'Tawi-Tawi', 'Zambales', 'Zamboanga del Norte',
  'Zamboanga del Sur', 'Zamboanga Sibugay'
];

const subscriptionPlans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    onboardingFee: 0,
    commission: 18,
    features: [
      'List up to 3 tours',
      'Basic analytics',
      'Email support',
      'Standard payment processing',
      'Mobile app access'
    ],
    recommended: false
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 199,
    onboardingFee: 0,
    commission: 15,
    features: [
      'List up to 5 tours',
      'Basic analytics',
      'Email support',
      'Standard payment processing',
      'Mobile app access'
    ],
    recommended: false
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 299,
    onboardingFee: 0,
    commission: 12,
    features: [
      'List up to 20 tours',
      'Advanced analytics & insights',
      'Priority support',
      'Faster payment processing',
      'Marketing tools',
      'Custom booking page',
      'API access'
    ],
    recommended: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 499,
    onboardingFee: 0,
    commission: 10,
    features: [
      'Unlimited tours',
      'Full analytics suite',
      'Dedicated account manager',
      'Same-day payouts',
      'White-label solutions',
      'Custom integrations',
      'Advanced reporting',
      'Multi-location support'
    ],
    recommended: false
  }
];

export const PartnerOnboarding: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    businessName: '',
    contactEmail: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    businessType: 'company',
    registrationNumber: '',
    taxId: '',
    address: {
      street: '',
      buildingName: '',
      city: '',
      state: '',
      continent: '',
      country: '',
      postalCode: ''
    },
    bankAccount: {
      accountHolderName: '',
      accountNumber: '',
      routingNumber: '',
      bankName: '',
      gcashMobileNumber: '',
      gcashAccountName: ''
    },
    subscriptionPlan: 'premium',
    documents: {
      businessLicense: null,
      tourismAccreditation: null,
      businessPermit: null,
      taxCertificate: null
    }
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const selectedPlan = subscriptionPlans.find(plan => plan.id === onboardingData.subscriptionPlan);
  const totalOnboardingCost = 99;

  const validateStep = (step: number) => {
    const newErrors: {[key: string]: string} = {};

    if (step === 1) {
      if (!onboardingData.businessName.trim()) newErrors.businessName = 'Business name is required';
      if (!onboardingData.contactEmail.trim()) {
        newErrors.contactEmail = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(onboardingData.contactEmail)) {
        newErrors.contactEmail = 'Please enter a valid email address';
      }
      if (!onboardingData.password.trim()) {
        newErrors.password = 'Password is required';
      } else if (onboardingData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters long';
      }
      if (!onboardingData.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!onboardingData.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!onboardingData.phone.trim()) {
        newErrors.phone = 'Phone is required';
      } else if (!/^[\d\s\+\-\(\)]+$/.test(onboardingData.phone)) {
        newErrors.phone = 'Please enter numerical values only';
      }
      if (!onboardingData.registrationNumber.trim()) newErrors.registrationNumber = 'Business Registration/Name Number is required';
    } else if (step === 2) {
      if (!onboardingData.address.street.trim()) newErrors.street = 'Street address is required';
      if (!onboardingData.address.city.trim()) newErrors.city = 'City is required';
      if (!onboardingData.address.continent.trim()) newErrors.continent = 'Continent is required';
      if (!onboardingData.address.country.trim()) newErrors.country = 'Country is required';
      if (!onboardingData.address.state.trim()) newErrors.state = 'State is required';
      if (!onboardingData.address.postalCode.trim()) {
        newErrors.postalCode = 'Postal code is required';
      } else if (!/^\d+$/.test(onboardingData.address.postalCode)) {
        newErrors.postalCode = 'Please enter numeric values only';
      }
      if (!onboardingData.documents.businessLicense) newErrors.businessLicense = 'Business License/Permit is required';
      if (!onboardingData.documents.tourismAccreditation) newErrors.tourismAccreditation = 'DOT/Tourism Board Accreditation is required';
      if (!onboardingData.documents.businessPermit) newErrors.businessPermit = "Mayor's/City Business Permit is required";
      if (!onboardingData.documents.taxCertificate) newErrors.taxCertificate = 'BIR/Tax Registration Certificate is required';
    } else if (step === 3) {
      if (!onboardingData.bankAccount.accountHolderName.trim()) newErrors.accountHolderName = 'Account holder name is required';
      if (!onboardingData.bankAccount.accountNumber.trim()) newErrors.accountNumber = 'Account number is required';
      if (!onboardingData.bankAccount.bankName.trim()) newErrors.bankName = 'Bank name is required';
      if (!onboardingData.bankAccount.gcashMobileNumber.trim()) {
        newErrors.gcashMobileNumber = 'GCash mobile number is required';
      } else if (!/^\+?[\d\s\-\(\)]+$/.test(onboardingData.bankAccount.gcashMobileNumber)) {
        newErrors.gcashMobileNumber = 'Please enter numeric values only';
      }
      if (!onboardingData.bankAccount.gcashAccountName.trim()) newErrors.gcashAccountName = 'GCash account name is required';
      if (onboardingData.bankAccount.gcashMobileNumber2 && onboardingData.bankAccount.gcashMobileNumber2.trim()) {
        if (!/^\+?[\d\s\-\(\)]+$/.test(onboardingData.bankAccount.gcashMobileNumber2)) {
          newErrors.gcashMobileNumber2 = 'Please enter numeric values only';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;
    
    setIsProcessing(true);
    
    try {
      // Simulate API call for partner onboarding with escrow payment
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // In real implementation, this would:
      // 1. Create Stripe Connect account for partner
      // 2. Process onboarding fee payment to escrow
      // 3. Store partner data in database
      // 4. Send verification documents for review
      
      console.log('Partner onboarding submitted:', {
        ...onboardingData,
        onboardingFee: totalOnboardingCost,
        escrowTransaction: {
          type: 'onboarding_fee',
          amount: totalOnboardingCost,
          status: 'completed'
        }
      });
      
      // Redirect to success page
      navigate('/partner-onboarding-success');
      
    } catch (error) {
      console.error('Onboarding error:', error);
      setErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setIsProcessing(false);
    }
  };

  const steps = [
    { number: 1, title: 'Business Information', active: currentStep === 1, completed: currentStep > 1 },
    { number: 2, title: 'Address & Documents', active: currentStep === 2, completed: currentStep > 2 },
    { number: 3, title: 'Banking Details', active: currentStep === 3, completed: currentStep > 3 },
    { number: 4, title: 'Plan & Payment', active: currentStep === 4, completed: false }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate('/partner-login')}
              className="flex items-center text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Login
            </button>
            <div className="flex items-center space-x-2">
              <Building2 className="w-6 h-6 text-amber-500" />
              <h1 className="text-lg font-semibold text-slate-900">Partner Onboarding</h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                  <h2 className="text-xl font-semibold text-slate-900">Business Information</h2>
                  <p className="text-slate-600">Tell us about your tour operation business</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Input
                    label="Business Name"
                    placeholder="Enter your business name"
                    value={onboardingData.businessName}
                    onChange={(e) => setOnboardingData({...onboardingData, businessName: e.target.value})}
                    error={errors.businessName}
                    required
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Contact Email"
                      type="email"
                      placeholder="business@example.com"
                      value={onboardingData.contactEmail}
                      onChange={(e) => setOnboardingData({...onboardingData, contactEmail: e.target.value})}
                      error={errors.contactEmail}
                      required
                    />
                    <Input
                      label="Phone Number"
                      type="tel"
                      placeholder="+63 912 345 6789"
                      value={onboardingData.phone}
                      onChange={(e) => {
                        const value = e.target.value;
                        setOnboardingData({...onboardingData, phone: value});
                        if (value && !/^[\d\s\+\-\(\)]+$/.test(value)) {
                          setErrors({...errors, phone: 'Please enter numerical values only'});
                        } else if (errors.phone === 'Please enter numerical values only') {
                          const newErrors = {...errors};
                          delete newErrors.phone;
                          setErrors(newErrors);
                        }
                      }}
                      error={errors.phone}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Business Type
                    </label>
                    <select
                      value={onboardingData.businessType}
                      onChange={(e) => setOnboardingData({...onboardingData, businessType: e.target.value as any})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="individual">Individual/Sole Proprietor</option>
                      <option value="company">Company/Corporation</option>
                      <option value="non_profit">Non-Profit Organization</option>
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Business Registration/Name Number"
                      placeholder="Enter registration/name number"
                      value={onboardingData.registrationNumber}
                      onChange={(e) => setOnboardingData({...onboardingData, registrationNumber: e.target.value})}
                      error={errors.registrationNumber}
                      required
                    />
                    <Input
                      label="Password"
                      type="password"
                      placeholder="Create a secure password"
                      value={onboardingData.password}
                      onChange={(e) => setOnboardingData({...onboardingData, password: e.target.value})}
                      error={errors.password}
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      placeholder="Enter your first name"
                      value={onboardingData.firstName}
                      onChange={(e) => setOnboardingData({...onboardingData, firstName: e.target.value})}
                      error={errors.firstName}
                      required
                    />
                    <Input
                      label="Last Name"
                      placeholder="Enter your last name"
                      value={onboardingData.lastName}
                      onChange={(e) => setOnboardingData({...onboardingData, lastName: e.target.value})}
                      error={errors.lastName}
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Tax ID Number (Optional)"
                      placeholder="Enter tax ID"
                      value={onboardingData.taxId}
                      onChange={(e) => setOnboardingData({...onboardingData, taxId: e.target.value})}
                    />
                  </div>
                  
                  <Button variant="gold" className="w-full" onClick={handleNext}>
                    Continue to Address
                  </Button>
                </CardContent>
              </Card>
            )}

            {currentStep === 2 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Address & Documents</h2>
                  <p className="text-slate-600">Provide your business address and upload required documents</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Input
                    label="No./Building Name"
                    placeholder="Enter building number or name"
                    value={onboardingData.address.buildingName || ''}
                    onChange={(e) => setOnboardingData({
                      ...onboardingData, 
                      address: {...onboardingData.address, buildingName: e.target.value}
                    })}
                  />
                  
                  <Input
                    label="Street Address"
                    placeholder="Enter street address"
                    value={onboardingData.address.street}
                    onChange={(e) => setOnboardingData({
                      ...onboardingData, 
                      address: {...onboardingData.address, street: e.target.value}
                    })}
                    error={errors.street}
                    required
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="City"
                      placeholder="Enter city"
                      value={onboardingData.address.city}
                      onChange={(e) => setOnboardingData({
                        ...onboardingData, 
                        address: {...onboardingData.address, city: e.target.value}
                      })}
                      error={errors.city}
                      required
                    />
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        State/Province *
                      </label>
                      {onboardingData.address.country === 'Philippines' ? (
                        <select
                          value={onboardingData.address.state}
                          onChange={(e) => setOnboardingData({
                            ...onboardingData,
                            address: {...onboardingData.address, state: e.target.value}
                          })}
                          className={`w-full px-3 py-2 border rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 ${
                            errors.state ? 'border-red-500' : 'border-slate-300'
                          }`}
                          required
                        >
                          <option value="">Select province</option>
                          {philippineProvinces.map((province) => (
                            <option key={province} value={province}>
                              {province}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          placeholder="Enter state/province"
                          value={onboardingData.address.state}
                          onChange={(e) => setOnboardingData({
                            ...onboardingData,
                            address: {...onboardingData.address, state: e.target.value}
                          })}
                          className={`w-full px-3 py-2 border rounded-lg bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 ${
                            errors.state ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                      )}
                      {errors.state && (
                        <p className="mt-1 text-sm text-red-600">{errors.state}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Continent *
                      </label>
                      <select
                        value={onboardingData.address.continent}
                        onChange={(e) => setOnboardingData({
                          ...onboardingData,
                          address: {...onboardingData.address, continent: e.target.value, country: '', state: ''}
                        })}
                        className={`w-full px-3 py-2 border rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 ${
                          errors.continent ? 'border-red-500' : 'border-slate-300'
                        }`}
                        required
                      >
                        <option value="">Select continent</option>
                        <option value="Asia">Asia</option>
                        <option value="Europe">Europe</option>
                        <option value="North America">North America</option>
                        <option value="South America">South America</option>
                        <option value="Africa">Africa</option>
                        <option value="Oceania">Oceania</option>
                      </select>
                      {errors.continent && (
                        <p className="mt-1 text-sm text-red-600">{errors.continent}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Country <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={onboardingData.address.country}
                        onChange={(e) => setOnboardingData({
                          ...onboardingData,
                          address: {...onboardingData.address, country: e.target.value, state: ''}
                        })}
                        disabled={!onboardingData.address.continent}
                        className={`w-full px-3 py-2 border rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all duration-200 ${
                          errors.country ? 'border-red-500' : 'border-slate-300'
                        } ${!onboardingData.address.continent ? 'opacity-50 cursor-not-allowed' : ''}`}
                        required
                      >
                        <option value="">Select country</option>
                        {getCountriesByContinent(onboardingData.address.continent).map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                      {errors.country && (
                        <p className="mt-1 text-sm text-red-600">{errors.country}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Postal Code"
                      placeholder="Enter postal code"
                      value={onboardingData.address.postalCode}
                      onChange={(e) => setOnboardingData({
                        ...onboardingData,
                        address: {...onboardingData.address, postalCode: e.target.value}
                      })}
                      error={errors.postalCode}
                      required
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-slate-900">Required Documents</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                        errors.businessLicense ? 'border-red-500 bg-red-50' : 'border-slate-300 hover:border-amber-300'
                      }`}>
                        <Upload className={`w-8 h-8 mx-auto mb-2 ${
                          errors.businessLicense ? 'text-red-500' : 'text-slate-400'
                        }`} />
                        <p className="text-sm font-medium text-slate-900">Business License/Permit *</p>
                        <p className="text-xs text-slate-500">PDF, JPG, PNG (Max 5MB)</p>
                        <input
                          type="file"
                          id="businessLicense"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setOnboardingData({
                                ...onboardingData,
                                documents: { ...onboardingData.documents, businessLicense: file }
                              });
                              if (errors.businessLicense) {
                                const newErrors = { ...errors };
                                delete newErrors.businessLicense;
                                setErrors(newErrors);
                              }
                            }
                          }}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => document.getElementById('businessLicense')?.click()}
                        >
                          {onboardingData.documents.businessLicense ? 'Change File' : 'Upload File'}
                        </Button>
                        {onboardingData.documents.businessLicense && (
                          <p className="text-xs text-green-600 mt-1 truncate">
                            {onboardingData.documents.businessLicense.name}
                          </p>
                        )}
                        {errors.businessLicense && (
                          <p className="text-xs text-red-600 mt-1">{errors.businessLicense}</p>
                        )}
                      </div>
                      <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                        errors.tourismAccreditation ? 'border-red-500 bg-red-50' : 'border-slate-300 hover:border-amber-300'
                      }`}>
                        <Upload className={`w-8 h-8 mx-auto mb-2 ${
                          errors.tourismAccreditation ? 'text-red-500' : 'text-slate-400'
                        }`} />
                        <p className="text-sm font-medium text-slate-900">DOT/ Tourism Board Accreditation Certificate *</p>
                        <p className="text-xs text-slate-500">PDF, JPG, PNG (Max 5MB)</p>
                        <input
                          type="file"
                          id="tourismAccreditation"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setOnboardingData({
                                ...onboardingData,
                                documents: { ...onboardingData.documents, tourismAccreditation: file }
                              });
                              if (errors.tourismAccreditation) {
                                const newErrors = { ...errors };
                                delete newErrors.tourismAccreditation;
                                setErrors(newErrors);
                              }
                            }
                          }}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => document.getElementById('tourismAccreditation')?.click()}
                        >
                          {onboardingData.documents.tourismAccreditation ? 'Change File' : 'Upload File'}
                        </Button>
                        {onboardingData.documents.tourismAccreditation && (
                          <p className="text-xs text-green-600 mt-1 truncate">
                            {onboardingData.documents.tourismAccreditation.name}
                          </p>
                        )}
                        {errors.tourismAccreditation && (
                          <p className="text-xs text-red-600 mt-1">{errors.tourismAccreditation}</p>
                        )}
                      </div>
                      <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                        errors.businessPermit ? 'border-red-500 bg-red-50' : 'border-slate-300 hover:border-amber-300'
                      }`}>
                        <Upload className={`w-8 h-8 mx-auto mb-2 ${
                          errors.businessPermit ? 'text-red-500' : 'text-slate-400'
                        }`} />
                        <p className="text-sm font-medium text-slate-900">Mayor's / City Business Permit *</p>
                        <p className="text-xs text-slate-500">PDF, JPG, PNG (Max 5MB)</p>
                        <input
                          type="file"
                          id="businessPermit"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setOnboardingData({
                                ...onboardingData,
                                documents: { ...onboardingData.documents, businessPermit: file }
                              });
                              if (errors.businessPermit) {
                                const newErrors = { ...errors };
                                delete newErrors.businessPermit;
                                setErrors(newErrors);
                              }
                            }
                          }}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => document.getElementById('businessPermit')?.click()}
                        >
                          {onboardingData.documents.businessPermit ? 'Change File' : 'Upload File'}
                        </Button>
                        {onboardingData.documents.businessPermit && (
                          <p className="text-xs text-green-600 mt-1 truncate">
                            {onboardingData.documents.businessPermit.name}
                          </p>
                        )}
                        {errors.businessPermit && (
                          <p className="text-xs text-red-600 mt-1">{errors.businessPermit}</p>
                        )}
                      </div>
                      <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                        errors.taxCertificate ? 'border-red-500 bg-red-50' : 'border-slate-300 hover:border-amber-300'
                      }`}>
                        <Upload className={`w-8 h-8 mx-auto mb-2 ${
                          errors.taxCertificate ? 'text-red-500' : 'text-slate-400'
                        }`} />
                        <p className="text-sm font-medium text-slate-900">BIR / Tax Registration Certificate *</p>
                        <p className="text-xs text-slate-500">PDF, JPG, PNG (Max 5MB)</p>
                        <input
                          type="file"
                          id="taxCertificate"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setOnboardingData({
                                ...onboardingData,
                                documents: { ...onboardingData.documents, taxCertificate: file }
                              });
                              if (errors.taxCertificate) {
                                const newErrors = { ...errors };
                                delete newErrors.taxCertificate;
                                setErrors(newErrors);
                              }
                            }
                          }}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
                          onClick={() => document.getElementById('taxCertificate')?.click()}
                        >
                          {onboardingData.documents.taxCertificate ? 'Change File' : 'Upload File'}
                        </Button>
                        {onboardingData.documents.taxCertificate && (
                          <p className="text-xs text-green-600 mt-1 truncate">
                            {onboardingData.documents.taxCertificate.name}
                          </p>
                        )}
                        {errors.taxCertificate && (
                          <p className="text-xs text-red-600 mt-1">{errors.taxCertificate}</p>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-4">
                    <Button variant="outline" className="flex-1" onClick={() => setCurrentStep(1)}>
                      Back
                    </Button>
                    <Button variant="gold" className="flex-1" onClick={handleNext}>
                      Continue to Banking
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 3 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Banking Details</h2>
                  <p className="text-slate-600">Provide your bank account information for payouts</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center text-blue-800">
                      <Shield className="w-5 h-5 mr-2" />
                      <span className="font-medium">Secure Banking Information</span>
                    </div>
                    <p className="text-sm text-blue-700 mt-1">
                      Your banking details are encrypted and securely stored. We use this information only for processing payouts.
                    </p>
                  </div>
                  
                  <Input
                    label="Account Holder Name"
                    placeholder="Enter account holder name"
                    value={onboardingData.bankAccount.accountHolderName}
                    onChange={(e) => setOnboardingData({
                      ...onboardingData, 
                      bankAccount: {...onboardingData.bankAccount, accountHolderName: e.target.value}
                    })}
                    error={errors.accountHolderName}
                    required
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Account Number"
                      placeholder="Enter account number"
                      value={onboardingData.bankAccount.accountNumber}
                      onChange={(e) => setOnboardingData({
                        ...onboardingData, 
                        bankAccount: {...onboardingData.bankAccount, accountNumber: e.target.value}
                      })}
                      error={errors.accountNumber}
                      required
                    />
                    <Input
                      label="Routing Number"
                      placeholder="Enter routing number"
                      value={onboardingData.bankAccount.routingNumber}
                      onChange={(e) => setOnboardingData({
                        ...onboardingData, 
                        bankAccount: {...onboardingData.bankAccount, routingNumber: e.target.value}
                      })}
                    />
                  </div>
                  
                  <Input
                    label="Bank Name"
                    placeholder="Enter bank name"
                    value={onboardingData.bankAccount.bankName}
                    onChange={(e) => setOnboardingData({
                      ...onboardingData,
                      bankAccount: {...onboardingData.bankAccount, bankName: e.target.value}
                    })}
                    error={errors.bankName}
                    required
                  />

                  <div className="space-y-4 pt-4 border-t border-slate-200">
                    <h3 className="text-lg font-medium text-slate-900">GCash Details</h3>
                    <p className="text-sm text-slate-600">Provide your GCash information for payouts</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="GCash Mobile Number"
                        placeholder="+63 912 345 6789"
                        value={onboardingData.bankAccount.gcashMobileNumber}
                        onChange={(e) => setOnboardingData({
                          ...onboardingData,
                          bankAccount: {...onboardingData.bankAccount, gcashMobileNumber: e.target.value}
                        })}
                        error={errors.gcashMobileNumber}
                        required
                      />
                      <Input
                        label="GCash Account Name"
                        placeholder="Enter GCash account name"
                        value={onboardingData.bankAccount.gcashAccountName}
                        onChange={(e) => setOnboardingData({
                          ...onboardingData,
                          bankAccount: {...onboardingData.bankAccount, gcashAccountName: e.target.value}
                        })}
                        error={errors.gcashAccountName}
                        required
                      />
                    </div>

                    <div className="space-y-4 pt-4">
                      <h4 className="text-base font-medium text-slate-900">Additional GCash Details (Optional)</h4>
                      <p className="text-sm text-slate-600">Add a second GCash account if needed</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Second GCash Mobile Number"
                          placeholder="+63 912 345 6789"
                          value={onboardingData.bankAccount.gcashMobileNumber2 || ''}
                          onChange={(e) => setOnboardingData({
                            ...onboardingData,
                            bankAccount: {...onboardingData.bankAccount, gcashMobileNumber2: e.target.value}
                          })}
                          error={errors.gcashMobileNumber2}
                        />
                        <Input
                          label="Second GCash Account Name"
                          placeholder="Enter GCash account name"
                          value={onboardingData.bankAccount.gcashAccountName2 || ''}
                          onChange={(e) => setOnboardingData({
                            ...onboardingData,
                            bankAccount: {...onboardingData.bankAccount, gcashAccountName2: e.target.value}
                          })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button variant="outline" className="flex-1" onClick={() => setCurrentStep(2)}>
                      Back
                    </Button>
                    <Button variant="gold" className="flex-1" onClick={handleNext}>
                      Continue to Payment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {currentStep === 4 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Choose Your Plan</h2>
                  <p className="text-slate-600">Select the plan that best fits your business needs</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    {subscriptionPlans.map((plan) => (
                      <div
                        key={plan.id}
                        className={`border rounded-lg p-6 cursor-pointer transition-all ${
                          onboardingData.subscriptionPlan === plan.id
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                        onClick={() => setOnboardingData({...onboardingData, subscriptionPlan: plan.id as any})}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <input
                                type="radio"
                                name="subscriptionPlan"
                                value={plan.id}
                                checked={onboardingData.subscriptionPlan === plan.id}
                                onChange={() => setOnboardingData({...onboardingData, subscriptionPlan: plan.id as any})}
                                className="mr-3"
                              />
                              <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                              {plan.recommended && (
                                <Badge variant="gold" className="ml-2">Recommended</Badge>
                              )}
                            </div>
                            <div className="mb-4">
                              <div className="text-2xl font-bold text-slate-900">
                                ${plan.price}/month
                              </div>
                              <div className="text-sm text-slate-600">
                                {plan.commission}% commission per booking
                              </div>
                              <div className="text-sm font-medium text-amber-600">
                                Monthly fee: ${plan.price}
                              </div>
                              <div className="text-sm text-slate-500 mt-1">
                                One-time onboarding: $99
                              </div>
                            </div>
                            <ul className="space-y-2">
                              {plan.features.map((feature, index) => (
                                <li key={index} className="flex items-center text-sm text-slate-600">
                                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <Button variant="outline" className="flex-1" onClick={() => setCurrentStep(3)}>
                      Back
                    </Button>
                    <Button 
                      variant="gold" 
                      className="flex-1" 
                      onClick={handleSubmit}
                      disabled={isProcessing}
                    >
                      {isProcessing ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Processing Payment...
                        </div>
                      ) : (
                        <>
                          <CreditCard className="w-4 h-4 mr-2" />
                          Pay ${totalOnboardingCost} & Complete Setup
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Plan Summary */}
              {selectedPlan && (
                <Card>
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-slate-900">Selected Plan</h3>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-900">{selectedPlan.name}</span>
                      {selectedPlan.recommended && (
                        <Badge variant="gold">Recommended</Badge>
                      )}
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Monthly Fee</span>
                        <span className="font-medium">${selectedPlan.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Commission</span>
                        <span className="font-medium">{selectedPlan.commission}%</span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span className="text-slate-600">One-time Onboarding Fee</span>
                        <span className="font-semibold text-amber-600">$99</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Benefits */}
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold text-slate-900">Partner Benefits</h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-2" />
                    <span>Average 40% revenue increase</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Users className="w-4 h-4 text-blue-500 mr-2" />
                    <span>Access to 10k+ travelers</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Star className="w-4 h-4 text-amber-500 mr-2" />
                    <span>Professional marketing support</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Shield className="w-4 h-4 text-purple-500 mr-2" />
                    <span>Payment protection & insurance</span>
                  </div>
                </CardContent>
              </Card>

              {/* Support */}
              <Card>
                <CardContent className="p-4 text-center">
                  <h4 className="font-medium text-slate-900 mb-2">Need Help?</h4>
                  <p className="text-sm text-slate-600 mb-4">
                    Our partner success team is here to help you get started.
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    Contact Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};