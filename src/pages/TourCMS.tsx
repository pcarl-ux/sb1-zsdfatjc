import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Send, Plus, Trash2, MapPin, Clock, Users, DollarSign, Calendar, Image, Globe, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

interface TourFormData {
  // Basic Information
  title: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  difficulty: string;
  featured: boolean;
  
  // Location & Duration
  continent: string;
  country: string;
  region: string;
  city: string;
  specificLocation: string;
  coordinates: { lat: string; lng: string };
  duration: { days: string; nights: string };
  
  // Participants & Pricing
  minParticipants: string;
  maxParticipants: string;
  minAge: string;
  maxAge: string;
  basePrice: string;
  currency: string;
  priceBreakdown: {
    accommodation: string;
    meals: string;
    transport: string;
    activities: string;
    guide: string;
  };
  groupDiscounts: Array<{ size: string; discount: string }>;
  
  // Schedule & Availability
  serviceType: string;
  availabilityType: string;
  tourSchedules: Array<{ id: string; startDate: string; endDate: string }>;
  operatingDays: string[];
  operatingHours: { start: string; end: string };
  advanceBookingDays: string;
  bookingCutoffHours: string;
  instantBooking: boolean;
  
  // Itinerary & Details
  meetupDropoffAddress: string;
  itineraryDetails: string;
  thingsToBring: string;
  whatsIncluded: string;
  whatsNotIncluded: string;
  itinerary: Array<{ day: string; title: string; description: string; activities: string[] }>;
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  
  // Accommodation & Transport
  accommodation: {
    name: string;
    address: string;
    type: string;
    amenities: string[];
    description: string;
  };
  transport: {
    pickupLocation: string;
    dropoffLocation: string;
    transportType: string;
    description: string;
    landTransportationDetails: string;
    waterTransportationDetails?: string;
  };
  
  // Requirements & Safety
  fitnessLevel: string;
  requiredEquipment: string[];
  providedEquipment: string[];
  safetyMeasures: string[];
  emergencyProcedures: string;
  accessibilityRequirements: string;
  guideInfo: {
    languages: string[];
    certifications: string[];
    experience: string;
  };
  
  // Media & SEO
  images: string[];
  primaryImage: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  whatToBring: string[];
  weatherConsiderations: string;
  culturalConsiderations: string;
}

const initialFormData: TourFormData = {
  title: '',
  shortDescription: '',
  longDescription: '',
  category: '',
  difficulty: '',
  featured: false,
  continent: '',
  country: '',
  region: '',
  city: '',
  specificLocation: '',
  coordinates: { lat: '', lng: '' },
  duration: { days: '', nights: '' },
  minParticipants: '1',
  maxParticipants: '',
  minAge: '',
  maxAge: '',
  basePrice: '',
  currency: 'USD',
  priceBreakdown: {
    accommodation: '',
    meals: '',
    transport: '',
    activities: '',
    guide: '',
  },
  groupDiscounts: [],
  serviceType: 'tour',
  availabilityType: 'shared',
  tourSchedules: [],
  operatingDays: [],
  operatingHours: { start: '', end: '' },
  advanceBookingDays: '',
  bookingCutoffHours: '',
  instantBooking: false,
  meetupDropoffAddress: '',
  itineraryDetails: '',
  thingsToBring: '',
  whatsIncluded: '',
  whatsNotIncluded: '',
  itinerary: [],
  highlights: [],
  inclusions: [],
  exclusions: [],
  accommodation: {
    name: '',
    address: '',
    type: '',
    amenities: [],
    description: ''
  },
  transport: {
    pickupLocation: '',
    dropoffLocation: '',
    transportType: '',
    description: '',
    landTransportationDetails: '',
    waterTransportationDetails: ''
  },
  fitnessLevel: '',
  requiredEquipment: [],
  providedEquipment: [],
  safetyMeasures: [],
  emergencyProcedures: '',
  accessibilityRequirements: '',
  guideInfo: {
    languages: [],
    certifications: [],
    experience: ''
  },
  images: [],
  primaryImage: '',
  seoTitle: '',
  seoDescription: '',
  seoKeywords: [],
  whatToBring: [],
  weatherConsiderations: '',
  culturalConsiderations: ''
};

const countriesByContinent: Record<string, string[]> = {
  asia: ['Afghanistan', 'Armenia', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Bhutan', 'Brunei', 'Cambodia', 'China', 'Georgia', 'India', 'Indonesia', 'Iran', 'Iraq', 'Israel', 'Japan', 'Jordan', 'Kazakhstan', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Lebanon', 'Malaysia', 'Maldives', 'Mongolia', 'Myanmar', 'Nepal', 'North Korea', 'Oman', 'Pakistan', 'Palestine', 'Philippines', 'Qatar', 'Saudi Arabia', 'Singapore', 'South Korea', 'Sri Lanka', 'Syria', 'Taiwan', 'Tajikistan', 'Thailand', 'Timor-Leste', 'Turkey', 'Turkmenistan', 'United Arab Emirates', 'Uzbekistan', 'Vietnam', 'Yemen'],
  europe: ['Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium', 'Bosnia and Herzegovina', 'Bulgaria', 'Croatia', 'Cyprus', 'Czech Republic', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Iceland', 'Ireland', 'Italy', 'Kosovo', 'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Malta', 'Moldova', 'Monaco', 'Montenegro', 'Netherlands', 'North Macedonia', 'Norway', 'Poland', 'Portugal', 'Romania', 'Russia', 'San Marino', 'Serbia', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland', 'Ukraine', 'United Kingdom', 'Vatican City'],
  'north-america': ['Antigua and Barbuda', 'Bahamas', 'Barbados', 'Belize', 'Canada', 'Costa Rica', 'Cuba', 'Dominica', 'Dominican Republic', 'El Salvador', 'Grenada', 'Guatemala', 'Haiti', 'Honduras', 'Jamaica', 'Mexico', 'Nicaragua', 'Panama', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Trinidad and Tobago', 'United States'],
  'south-america': ['Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Ecuador', 'Guyana', 'Paraguay', 'Peru', 'Suriname', 'Uruguay', 'Venezuela'],
  africa: ['Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cameroon', 'Cape Verde', 'Central African Republic', 'Chad', 'Comoros', 'Congo', 'Democratic Republic of the Congo', 'Djibouti', 'Egypt', 'Equatorial Guinea', 'Eritrea', 'Eswatini', 'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea', 'Guinea-Bissau', 'Ivory Coast', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Madagascar', 'Malawi', 'Mali', 'Mauritania', 'Mauritius', 'Morocco', 'Mozambique', 'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'Sao Tome and Principe', 'Senegal', 'Seychelles', 'Sierra Leone', 'Somalia', 'South Africa', 'South Sudan', 'Sudan', 'Tanzania', 'Togo', 'Tunisia', 'Uganda', 'Zambia', 'Zimbabwe'],
  oceania: ['Australia', 'Fiji', 'Kiribati', 'Marshall Islands', 'Micronesia', 'Nauru', 'New Zealand', 'Palau', 'Papua New Guinea', 'Samoa', 'Solomon Islands', 'Tonga', 'Tuvalu', 'Vanuatu']
};

export function TourCMS() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<TourFormData>(initialFormData);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  const steps = [
    { id: 1, title: 'Basic Information', icon: Globe },
    { id: 2, title: 'Location & Duration', icon: MapPin },
    { id: 3, title: 'Participants & Pricing', icon: Users },
    { id: 4, title: 'Schedule & Availability', icon: Calendar },
    { id: 5, title: 'Itinerary & Details', icon: Clock },
    { id: 6, title: 'Accommodation & Transport', icon: MapPin },
    { id: 7, title: 'Requirements & Safety', icon: Shield },
    { id: 8, title: 'Media & SEO', icon: Image }
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => {
      const updates: Partial<TourFormData> = { [field]: value };

      if (field === 'continent') {
        updates.country = '';
      }

      return {
        ...prev,
        ...updates
      };
    });
  };

  const handleNestedInputChange = (parent: string, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof TourFormData] as any,
        [field]: value
      }
    }));
  };

  const handleArrayAdd = (field: string, value: string) => {
    if (value.trim()) {
      setFormData(prev => ({
        ...prev,
        [field]: [...(prev[field as keyof TourFormData] as string[]), value.trim()]
      }));
    }
  };

  const handleArrayRemove = (field: string, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof TourFormData] as string[]).filter((_, i) => i !== index)
    }));
  };

  const addTourSchedule = () => {
    const newSchedule = {
      id: Date.now().toString(),
      startDate: '',
      endDate: ''
    };
    setFormData(prev => ({
      ...prev,
      tourSchedules: [...prev.tourSchedules, newSchedule]
    }));
  };

  const removeTourSchedule = (scheduleId: string) => {
    setFormData(prev => ({
      ...prev,
      tourSchedules: prev.tourSchedules.filter(schedule => schedule.id !== scheduleId)
    }));
  };

  const updateTourSchedule = (scheduleId: string, field: 'startDate' | 'endDate', value: string) => {
    setFormData(prev => ({
      ...prev,
      tourSchedules: prev.tourSchedules.map(schedule =>
        schedule.id === scheduleId ? { ...schedule, [field]: value } : schedule
      )
    }));
  };
  const handleSaveDraft = () => {
    // Save draft logic
    console.log('Saving draft...', formData);
    alert('Draft saved successfully!');
  };

  const handleSubmitForReview = () => {
    const processedFormData = {
      ...formData,
      itineraryDetails: formData.itineraryDetails
        .split('\n')
        .filter(line => line.trim())
        .map(line => line.trim()),
      thingsToBring: formData.thingsToBring
        .split('\n')
        .filter(line => line.trim())
        .map(line => line.trim()),
      whatsIncluded: formData.whatsIncluded
        .split('\n')
        .filter(line => line.trim())
        .map(line => line.trim()),
      whatsNotIncluded: formData.whatsNotIncluded
        .split('\n')
        .filter(line => line.trim())
        .map(line => line.trim())
    };

    console.log('Submitting for review...', processedFormData);
    alert('Tour submitted for review successfully!');
    navigate('/vendor');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Basic Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tour Title *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Enter tour title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select category</option>
                  <option value="adventure">Adventure Tours</option>
                  <option value="cultural">Cultural Tours</option>
                  <option value="nature">Nature Tours</option>
                  <option value="food">Food Tours</option>
                  <option value="historical">Historical Tours</option>
                  <option value="beach">Beach Tours</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Type *
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => handleInputChange('serviceType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="tour">Tour</option>
                  <option value="experience">Experience</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Short Description *
              </label>
              <textarea
                value={formData.shortDescription}
                onChange={(e) => handleInputChange('shortDescription', e.target.value)}
                placeholder="Brief description (max 150 characters)"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                maxLength={150}
              />
              <p className="text-sm text-gray-500 mt-1">
                {formData.shortDescription.length}/150 characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Long Description
              </label>
              <textarea
                value={formData.longDescription}
                onChange={(e) => handleInputChange('longDescription', e.target.value)}
                placeholder="Detailed description"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={6}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Difficulty Level
                </label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => handleInputChange('difficulty', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select difficulty</option>
                  <option value="easy">Easy</option>
                  <option value="moderate">Moderate</option>
                  <option value="challenging">Challenging</option>
                  <option value="extreme">Extreme</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => handleInputChange('featured', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                  Featured Tour
                </label>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Location & Duration</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Continent *
                </label>
                <select
                  value={formData.continent}
                  onChange={(e) => handleInputChange('continent', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select continent</option>
                  <option value="asia">Asia</option>
                  <option value="europe">Europe</option>
                  <option value="north-america">North America</option>
                  <option value="south-america">South America</option>
                  <option value="africa">Africa</option>
                  <option value="oceania">Oceania</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country *
                </label>
                <select
                  value={formData.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!formData.continent}
                >
                  <option value="">{formData.continent ? 'Select country' : 'Select continent first'}</option>
                  {formData.continent && countriesByContinent[formData.continent]?.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Region
                </label>
                <Input
                  value={formData.region}
                  onChange={(e) => handleInputChange('region', e.target.value)}
                  placeholder="Enter region/state"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <Input
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="Enter city"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Specific Location
              </label>
              <Input
                value={formData.specificLocation}
                onChange={(e) => handleInputChange('specificLocation', e.target.value)}
                placeholder="Enter specific location or landmark"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Latitude
                </label>
                <Input
                  value={formData.coordinates.lat}
                  onChange={(e) => handleNestedInputChange('coordinates', 'lat', e.target.value)}
                  placeholder="Enter latitude"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Longitude
                </label>
                <Input
                  value={formData.coordinates.lng}
                  onChange={(e) => handleNestedInputChange('coordinates', 'lng', e.target.value)}
                  placeholder="Enter longitude"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Days *
                </label>
                <Input
                  type="number"
                  min="0"
                  value={formData.duration.days}
                  onChange={(e) => handleNestedInputChange('duration', 'days', e.target.value)}
                  placeholder="Enter number of days"
                />
                <p className="mt-1 text-xs text-gray-500">The total days of the tour experience</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Nights *
                </label>
                <Input
                  type="number"
                  min="0"
                  value={formData.duration.nights}
                  onChange={(e) => handleNestedInputChange('duration', 'nights', e.target.value)}
                  placeholder="Enter number of nights"
                />
                <p className="mt-1 text-xs text-gray-500">The total nights of accommodation included</p>
              </div>
            </div>

            {formData.duration.days && formData.duration.nights && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Tour Duration:</strong> {formData.duration.days} {parseInt(formData.duration.days) === 1 ? 'Day' : 'Days'} / {formData.duration.nights} {parseInt(formData.duration.nights) === 1 ? 'Night' : 'Nights'}
                </p>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Participants & Pricing</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Participants *
                </label>
                <Input
                  type="number"
                  value={formData.minParticipants}
                  onChange={(e) => handleInputChange('minParticipants', e.target.value)}
                  placeholder="Enter minimum participants"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Participants *
                </label>
                <Input
                  type="number"
                  value={formData.maxParticipants}
                  onChange={(e) => handleInputChange('maxParticipants', e.target.value)}
                  placeholder="Enter maximum participants"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Age
                </label>
                <Input
                  type="number"
                  value={formData.minAge}
                  onChange={(e) => handleInputChange('minAge', e.target.value)}
                  placeholder="Enter minimum age"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Age
                </label>
                <Input
                  type="number"
                  value={formData.maxAge}
                  onChange={(e) => handleInputChange('maxAge', e.target.value)}
                  placeholder="Enter maximum age (leave blank for no limit)"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Price *
                </label>
                <Input
                  type="number"
                  value={formData.basePrice}
                  onChange={(e) => handleInputChange('basePrice', e.target.value)}
                  placeholder="Enter base price per person"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Currency *
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="USD">USD</option>
                  <option value="PHP">PHP</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-md font-medium text-gray-900 mb-4">Estimated Price Breakdown per Participant</h4>
              <p className="text-sm text-gray-500 mb-4">Break down the base price into individual cost components (optional)</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Accommodation
                  </label>
                  <Input
                    type="number"
                    value={formData.priceBreakdown.accommodation}
                    onChange={(e) => {
                      const breakdown = { ...formData.priceBreakdown, accommodation: e.target.value };
                      handleInputChange('priceBreakdown', breakdown);
                    }}
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meals
                  </label>
                  <Input
                    type="number"
                    value={formData.priceBreakdown.meals}
                    onChange={(e) => {
                      const breakdown = { ...formData.priceBreakdown, meals: e.target.value };
                      handleInputChange('priceBreakdown', breakdown);
                    }}
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transport
                  </label>
                  <Input
                    type="number"
                    value={formData.priceBreakdown.transport}
                    onChange={(e) => {
                      const breakdown = { ...formData.priceBreakdown, transport: e.target.value };
                      handleInputChange('priceBreakdown', breakdown);
                    }}
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Activities
                  </label>
                  <Input
                    type="number"
                    value={formData.priceBreakdown.activities}
                    onChange={(e) => {
                      const breakdown = { ...formData.priceBreakdown, activities: e.target.value };
                      handleInputChange('priceBreakdown', breakdown);
                    }}
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Guide
                  </label>
                  <Input
                    type="number"
                    value={formData.priceBreakdown.guide}
                    onChange={(e) => {
                      const breakdown = { ...formData.priceBreakdown, guide: e.target.value };
                      handleInputChange('priceBreakdown', breakdown);
                    }}
                    placeholder="0.00"
                  />
                </div>
              </div>

              {(formData.priceBreakdown.accommodation ||
                formData.priceBreakdown.meals ||
                formData.priceBreakdown.transport ||
                formData.priceBreakdown.activities ||
                formData.priceBreakdown.guide) && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Total Breakdown:</span>
                    <span className="text-lg font-semibold text-gray-900">
                      {formData.currency} {
                        (
                          parseFloat(formData.priceBreakdown.accommodation || '0') +
                          parseFloat(formData.priceBreakdown.meals || '0') +
                          parseFloat(formData.priceBreakdown.transport || '0') +
                          parseFloat(formData.priceBreakdown.activities || '0') +
                          parseFloat(formData.priceBreakdown.guide || '0')
                        ).toFixed(2)
                      }
                    </span>
                  </div>
                  {formData.basePrice && (
                    <p className="text-xs text-gray-500 mt-2">
                      {parseFloat(formData.basePrice) === (
                        parseFloat(formData.priceBreakdown.accommodation || '0') +
                        parseFloat(formData.priceBreakdown.meals || '0') +
                        parseFloat(formData.priceBreakdown.transport || '0') +
                        parseFloat(formData.priceBreakdown.activities || '0') +
                        parseFloat(formData.priceBreakdown.guide || '0')
                      ) ? '✓ Breakdown matches base price' : '⚠ Breakdown does not match base price'}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Schedule & Availability</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Availability Type *
                </label>
                <select
                  value={formData.availabilityType}
                  onChange={(e) => handleInputChange('availabilityType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="shared">Shared (Group bookings)</option>
                  <option value="exclusive">Exclusive (Private bookings)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Tour Schedules *
                </label>
                <button
                  type="button"
                  onClick={addTourSchedule}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  + Add Schedule
                </button>
              </div>
              
              {formData.tourSchedules.length === 0 ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <div className="text-gray-500 mb-2">No schedules added yet</div>
                  <div className="text-sm text-gray-400">Click "Add Schedule" to create your first tour schedule</div>
                </div>
              ) : (
                <div className="space-y-4">
                  {formData.tourSchedules.map((schedule, index) => (
                    <div key={schedule.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-gray-900">Schedule {index + 1}</h4>
                        <button
                          type="button"
                          onClick={() => removeTourSchedule(schedule.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Start Date
                          </label>
                          <input
                            type="date"
                            value={schedule.startDate}
                            onChange={(e) => updateTourSchedule(schedule.id, 'startDate', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            End Date
                          </label>
                          <input
                            type="date"
                            value={schedule.endDate}
                            onChange={(e) => updateTourSchedule(schedule.id, 'endDate', e.target.value)}
                            min={schedule.startDate}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Advance Booking Days
                </label>
                <input
                  type="number"
                  value={formData.advanceBookingDays}
                  onChange={(e) => handleInputChange('advanceBookingDays', e.target.value)}
                  placeholder="e.g., 7"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Minimum days required to book ahead</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Booking Cutoff Hours
                </label>
                <input
                  type="number"
                  value={formData.bookingCutoffHours}
                  onChange={(e) => handleInputChange('bookingCutoffHours', e.target.value)}
                  placeholder="e.g., 24"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Hours before tour when booking closes</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Instant Booking
                </label>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="instantBooking"
                    checked={formData.instantBooking}
                    onChange={(e) => handleInputChange('instantBooking', e.target.checked)}
                    className="mr-2"
                  />
                  <label htmlFor="instantBooking" className="text-sm text-gray-700">
                    Enable instant confirmation
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1">Bookings are confirmed immediately</p>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Itinerary & Details</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meet-up & Drop-off Address *
              </label>
              <textarea
                value={formData.meetupDropoffAddress}
                onChange={(e) => handleInputChange('meetupDropoffAddress', e.target.value)}
                placeholder="Enter the meet-up and drop-off address"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Itinerary Details *
              </label>
              <textarea
                value={formData.itineraryDetails}
                onChange={(e) => handleInputChange('itineraryDetails', e.target.value)}
                placeholder="Enter each itinerary item on a new line&#10;Example:&#10;Day 1: Arrival and city tour&#10;Day 2: Beach activities&#10;Day 3: Mountain hiking"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={6}
              />
              <p className="mt-2 text-sm text-gray-600">
                Each line will be displayed as a bullet point
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Things to Bring *
              </label>
              <textarea
                value={formData.thingsToBring}
                onChange={(e) => handleInputChange('thingsToBring', e.target.value)}
                placeholder="Enter each item on a new line&#10;Example:&#10;Water bottle&#10;Sunscreen&#10;Comfortable shoes"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
              <p className="mt-2 text-sm text-gray-600">
                Each line will be displayed as a bullet point
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's Included *
              </label>
              <textarea
                value={formData.whatsIncluded}
                onChange={(e) => handleInputChange('whatsIncluded', e.target.value)}
                placeholder="Enter each item on a new line&#10;Example:&#10;Accommodation for 3 nights&#10;All meals (breakfast, lunch, dinner)&#10;Professional tour guide"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
              <p className="mt-2 text-sm text-gray-600">
                Each line will be displayed as a bullet point
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's Not Included *
              </label>
              <textarea
                value={formData.whatsNotIncluded}
                onChange={(e) => handleInputChange('whatsNotIncluded', e.target.value)}
                placeholder="Enter each item on a new line&#10;Example:&#10;International flights&#10;Travel insurance&#10;Personal expenses"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
              <p className="mt-2 text-sm text-gray-600">
                Each line will be displayed as a bullet point
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cancellation Policies *
              </label>
              <textarea
                value={formData.cancellationPolicies}
                onChange={(e) => handleInputChange('cancellationPolicies', e.target.value)}
                placeholder="Enter each policy on a new line&#10;Example:&#10;Free cancellation up to 48 hours before departure&#10;50% refund for cancellations within 48 hours&#10;No refund for cancellations within 24 hours"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
              <p className="mt-2 text-sm text-gray-600">
                Each line will be displayed as a bullet point
              </p>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Accommodation & Transport</h3>

            <div className="border-b border-gray-200 pb-6">
              <h4 className="text-md font-medium text-gray-900 mb-4">Accommodation Details</h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Accommodation Name *
                  </label>
                  <Input
                    value={formData.accommodation.name}
                    onChange={(e) => handleNestedInputChange('accommodation', 'name', e.target.value)}
                    placeholder="Enter accommodation name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Accommodation Address *
                  </label>
                  <textarea
                    value={formData.accommodation.address}
                    onChange={(e) => handleNestedInputChange('accommodation', 'address', e.target.value)}
                    placeholder="Enter complete accommodation address"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Transportation Details</h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Land Transportation Details *
                  </label>
                  <textarea
                    value={formData.transport.landTransportationDetails}
                    onChange={(e) => handleNestedInputChange('transport', 'landTransportationDetails', e.target.value)}
                    placeholder="Describe land transportation arrangements (vehicles, routes, schedules, etc.)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Water Transportation Details (Optional)
                  </label>
                  <textarea
                    value={formData.transport.waterTransportationDetails || ''}
                    onChange={(e) => handleNestedInputChange('transport', 'waterTransportationDetails', e.target.value)}
                    placeholder="Describe water transportation arrangements if applicable (boats, ferries, schedules, etc.)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                  />
                  <p className="text-xs text-gray-500 mt-1">Only if water transportation is included in the tour</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Requirements & Safety</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fitness Level *
              </label>
              <select
                value={formData.fitnessLevel}
                onChange={(e) => handleInputChange('fitnessLevel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select fitness level</option>
                <option value="low">Low - Suitable for everyone</option>
                <option value="moderate">Moderate - Basic fitness required</option>
                <option value="high">High - Good fitness required</option>
                <option value="very-high">Very High - Excellent fitness required</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Safety Measures *
              </label>
              <textarea
                value={formData.safetyMeasures.join('\n')}
                onChange={(e) => handleInputChange('safetyMeasures', e.target.value.split('\n').filter(item => item.trim()))}
                placeholder="Enter safety measures (one per line)&#10;Example:&#10;- First aid kit available&#10;- Professional guide accompaniment&#10;- Safety briefing before tour"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={6}
              />
              <p className="text-xs text-gray-500 mt-1">Enter each safety measure on a new line</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Emergency Procedures *
              </label>
              <textarea
                value={formData.emergencyProcedures}
                onChange={(e) => handleInputChange('emergencyProcedures', e.target.value)}
                placeholder="Describe emergency procedures and protocols"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Requirements and Safety Precautions for PWDs, Seniors, Persons with Medical Conditions or Injury, Toddlers and Infants
              </label>
              <textarea
                value={formData.accessibilityRequirements}
                onChange={(e) => handleInputChange('accessibilityRequirements', e.target.value)}
                placeholder="Enter requirements and safety precautions (one per line)&#10;Example:&#10;- Wheelchair accessible routes available&#10;- Senior citizens should consult with doctor before booking&#10;- Not recommended for persons with heart conditions&#10;- Children under 3 years must be accompanied by guardian&#10;- Infant carrier required for babies"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={6}
              />
              <p className="text-xs text-gray-500 mt-1">Optional - Enter each requirement or precaution on a new line for bulleted listing</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Required Equipment
              </label>
              <textarea
                value={formData.requiredEquipment.join('\n')}
                onChange={(e) => handleInputChange('requiredEquipment', e.target.value.split('\n').filter(item => item.trim()))}
                placeholder="Enter required equipment (one per line)&#10;Example:&#10;- Hiking boots&#10;- Water bottle&#10;- Sunscreen"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
              <p className="text-xs text-gray-500 mt-1">Enter each item on a new line</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Provided Equipment
              </label>
              <textarea
                value={formData.providedEquipment.join('\n')}
                onChange={(e) => handleInputChange('providedEquipment', e.target.value.split('\n').filter(item => item.trim()))}
                placeholder="Enter provided equipment (one per line)&#10;Example:&#10;- Safety helmet&#10;- Life jacket&#10;- Snorkeling gear"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              />
              <p className="text-xs text-gray-500 mt-1">Enter each item on a new line</p>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-4">Guide Information</h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Languages Spoken
                  </label>
                  <textarea
                    value={formData.guideInfo.languages.join('\n')}
                    onChange={(e) => handleNestedInputChange('guideInfo', 'languages', e.target.value.split('\n').filter(item => item.trim()))}
                    placeholder="Enter languages (one per line)&#10;Example:&#10;- English&#10;- Spanish&#10;- Mandarin"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Certifications
                  </label>
                  <textarea
                    value={formData.guideInfo.certifications.join('\n')}
                    onChange={(e) => handleNestedInputChange('guideInfo', 'certifications', e.target.value.split('\n').filter(item => item.trim()))}
                    placeholder="Enter certifications (one per line)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Guide Experience
                  </label>
                  <textarea
                    value={formData.guideInfo.experience}
                    onChange={(e) => handleNestedInputChange('guideInfo', 'experience', e.target.value)}
                    placeholder="Describe guide's experience and background"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Media & SEO</h3>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tour Photos *
              </label>
              <p className="text-sm text-gray-500 mb-4">Upload up to 3 photos of your tour</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-400 transition-colors">
                    {uploadedImages[index] ? (
                      <div className="relative">
                        <img
                          src={uploadedImages[index]}
                          alt={`Tour photo ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const newImages = [...uploadedImages];
                            newImages[index] = '';
                            setUploadedImages(newImages);
                            const newFormImages = formData.images.filter((_, i) => i !== index);
                            handleInputChange('images', newFormImages);
                          }}
                          className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="mt-2 text-center">
                          <p className="text-sm text-gray-600">Photo {index + 1}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-48">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                const imageUrl = reader.result as string;
                                const newImages = [...uploadedImages];
                                newImages[index] = imageUrl;
                                setUploadedImages(newImages);
                                const newFormImages = [...formData.images];
                                newFormImages[index] = imageUrl;
                                handleInputChange('images', newFormImages);
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="hidden"
                          id={`photo-upload-${index}`}
                        />
                        <label
                          htmlFor={`photo-upload-${index}`}
                          className="cursor-pointer flex flex-col items-center"
                        >
                          <Image className="w-12 h-12 text-gray-400 mb-2" />
                          <span className="text-sm text-gray-500">Upload Photo {index + 1}</span>
                          <span className="text-xs text-gray-400 mt-1">Click to browse</span>
                        </label>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">Recommended: JPG, PNG or WEBP. Max size: 5MB per image</p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-md font-medium text-gray-900 mb-4">SEO Settings</h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SEO Title
                  </label>
                  <Input
                    value={formData.seoTitle}
                    onChange={(e) => handleInputChange('seoTitle', e.target.value)}
                    placeholder="Enter SEO-friendly title (max 60 characters)"
                    maxLength={60}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.seoTitle.length}/60 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SEO Description
                  </label>
                  <textarea
                    value={formData.seoDescription}
                    onChange={(e) => handleInputChange('seoDescription', e.target.value)}
                    placeholder="Enter meta description (max 160 characters)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    maxLength={160}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {formData.seoDescription.length}/160 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SEO Keywords
                  </label>
                  <textarea
                    value={formData.seoKeywords.join('\n')}
                    onChange={(e) => handleInputChange('seoKeywords', e.target.value.split('\n').filter(item => item.trim()))}
                    placeholder="Enter keywords (one per line)&#10;Example:&#10;- Adventure tour&#10;- Hiking&#10;- Nature exploration"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter each keyword on a new line</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-md font-medium text-gray-900 mb-4">Additional Information</h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weather Considerations
                  </label>
                  <textarea
                    value={formData.weatherConsiderations}
                    onChange={(e) => handleInputChange('weatherConsiderations', e.target.value)}
                    placeholder="Describe weather-related information and recommendations"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cultural Considerations
                  </label>
                  <textarea
                    value={formData.culturalConsiderations}
                    onChange={(e) => handleInputChange('culturalConsiderations', e.target.value)}
                    placeholder="Describe cultural considerations and etiquette"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Step {currentStep}</h3>
            <p className="text-gray-600">Content for step {currentStep} will be implemented here.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                onClick={() => navigate('/vendor')}
                className="mr-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">
                {formData.title || 'Create New Tour'}
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => setIsPreviewMode(!isPreviewMode)}
              >
                <Eye className="w-4 h-4 mr-2" />
                {isPreviewMode ? 'Edit Mode' : 'Preview'}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleSaveDraft}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
              
              <Button
                onClick={handleSubmitForReview}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit for Review
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <Card className="p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Progress</h3>
              <div className="space-y-2">
                {steps.map((step) => {
                  const Icon = step.icon;
                  const isActive = step.id === currentStep;
                  const isCompleted = step.id < currentStep;
                  
                  return (
                    <button
                      key={step.id}
                      onClick={() => setCurrentStep(step.id)}
                      className={`w-full flex items-center p-3 rounded-lg text-left transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : isCompleted
                          ? 'bg-green-50 text-green-700'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-3" />
                      <div>
                        <div className="text-sm font-medium">{step.title}</div>
                        <div className="text-xs">
                          Step {step.id} of {steps.length}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <Card className="p-6">
              {renderStepContent()}
              
              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                  disabled={currentStep === 1}
                >
                  Previous
                </Button>
                
                <Button
                  onClick={() => setCurrentStep(Math.min(steps.length, currentStep + 1))}
                  disabled={currentStep === steps.length}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Next
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}