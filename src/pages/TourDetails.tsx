import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  Users, 
  MapPin, 
  Heart, 
  Share2, 
  Calendar,
  Shield,
  Award,
  CheckCircle,
  XCircle,
  Camera,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  CreditCard,
  Info
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { allTours } from '../data/mockData';

export const TourDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [activeTab, setActiveTab] = useState('overview');

  // Find the tour by ID (in real app, this would be an API call)
  const tour = allTours.find(t => t.id === id);

  if (!tour) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Tour Not Found</h2>
          <p className="text-slate-600 mb-6">The tour you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/')} variant="gold">
            Return Home
          </Button>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === tour.imageUrls.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? tour.imageUrls.length - 1 : prev - 1
    );
  };

  const handleBooking = () => {
    if (!selectedDate) {
      alert('Please select a date for your tour');
      return;
    }
    
    // Navigate to booking checkout with tour details
    const bookingParams = new URLSearchParams({
      date: selectedDate,
      travelers: travelers.toString(),
      total: (tour.price.base * travelers).toString()
    });
    
    navigate(`/booking/${tour.id}?${bookingParams.toString()}`);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'inclusions', label: 'What\'s Included' },
    { id: 'reviews', label: 'Reviews' }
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
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="relative">
              <div className="relative h-96 rounded-2xl overflow-hidden">
                <img
                  src={tour.imageUrls[currentImageIndex]}
                  alt={tour.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                
                {/* Image Navigation */}
                {tour.imageUrls.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Image Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {tour.imageUrls.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {tour.featured && (
                    <Badge variant="gold">Featured</Badge>
                  )}
                  {tour.lastMinuteDeal && (
                    <Badge variant="danger">Last Minute Deal</Badge>
                  )}
                </div>

                {/* Photo Count */}
                <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm flex items-center">
                  <Camera className="w-4 h-4 mr-1" />
                  {tour.imageUrls.length} photos
                </div>
              </div>
            </div>

            {/* Tour Info */}
            <div>
              <div className="flex items-center text-sm text-slate-500 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                {tour.destination.name}, {tour.destination.country}
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-4">
                {tour.title}
              </h1>
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400 mr-1" />
                  <span className="font-medium">{tour.rating}</span>
                  <span className="text-slate-500 ml-1">({tour.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center text-slate-600">
                  <Clock className="w-4 h-4 mr-1" />
                  {tour.duration} days
                </div>
                <div className="flex items-center text-slate-600">
                  <Users className="w-4 h-4 mr-1" />
                  Max {tour.groupSize.max} people
                </div>
              </div>

              {/* Vendor Info */}
              <div className="flex items-center p-4 bg-white rounded-xl border border-slate-200 mb-6">
                <div className="text-2xl mr-3">{tour.vendor.logo}</div>
                <div className="flex-1">
                  <div className="flex items-center">
                    <h3 className="font-semibold text-slate-900 mr-2">Verified Tour Operator</h3>
                    {tour.vendor.verified && (
                      <Badge variant="success" className="text-xs">
                        <Shield className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center text-sm text-slate-500">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                    {tour.vendor.rating} • {tour.vendor.yearsInBusiness} years in business
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div>
              <div className="border-b border-slate-200 mb-6">
                <nav className="flex space-x-8">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? 'border-amber-500 text-amber-600'
                          : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="space-y-6">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-4">About This Experience</h3>
                      <p className="text-slate-600 leading-relaxed mb-6">
                        {tour.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-4">Highlights</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {tour.highlights.map((highlight, index) => (
                          <div key={index} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                            <span className="text-slate-600">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 mb-4">Accommodation & Transport</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card>
                          <CardContent className="p-4">
                            <h4 className="font-medium text-slate-900 mb-2">Accommodation</h4>
                            <p className="text-sm text-slate-600 mb-2">{tour.accommodation.name}</p>
                            <p className="text-sm text-slate-500">{tour.accommodation.description}</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4">
                            <h4 className="font-medium text-slate-900 mb-2">Transportation</h4>
                            <p className="text-sm text-slate-600">{tour.transportation.description}</p>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'itinerary' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-slate-900">Day-by-Day Itinerary</h3>
                    <div className="space-y-6">
                      {tour.itinerary.map((day, index) => (
                        <Card key={index}>
                          <CardContent className="p-6">
                            <div className="flex items-start">
                              <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
                                <span className="font-bold text-amber-600">Day {day.day}</span>
                              </div>
                              <div className="flex-1">
                                <h4 className="text-lg font-semibold text-slate-900 mb-2">{day.title}</h4>
                                <p className="text-slate-600 mb-4">{day.description}</p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                  <div>
                                    <h5 className="font-medium text-slate-900 mb-2">Activities</h5>
                                    <ul className="space-y-1">
                                      {day.activities.map((activity, actIndex) => (
                                        <li key={actIndex} className="text-slate-600">• {activity}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-slate-900 mb-2">Meals</h5>
                                    <ul className="space-y-1">
                                      {day.meals.map((meal, mealIndex) => (
                                        <li key={mealIndex} className="text-slate-600">• {meal}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <h5 className="font-medium text-slate-900 mb-2">Accommodation</h5>
                                    <p className="text-slate-600">{day.accommodation}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'inclusions' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-4 text-green-600">What's Included</h3>
                        <div className="space-y-3">
                          {tour.inclusions.map((inclusion, index) => (
                            <div key={index} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-600">{inclusion}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-4 text-red-600">What's Not Included</h3>
                        <div className="space-y-3">
                          {tour.exclusions.map((exclusion, index) => (
                            <div key={index} className="flex items-start">
                              <XCircle className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-600">{exclusion}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Card className="bg-amber-50 border-amber-200">
                      <CardContent className="p-6">
                        <div className="flex items-start">
                          <Info className="w-5 h-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-medium text-amber-800 mb-2">Price Breakdown</h4>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                              <div>
                                <span className="text-amber-700">Accommodation:</span>
                                <div className="font-medium">${tour.price.priceBreakdown.accommodation}</div>
                              </div>
                              <div>
                                <span className="text-amber-700">Meals:</span>
                                <div className="font-medium">${tour.price.priceBreakdown.meals}</div>
                              </div>
                              <div>
                                <span className="text-amber-700">Activities:</span>
                                <div className="font-medium">${tour.price.priceBreakdown.activities}</div>
                              </div>
                              <div>
                                <span className="text-amber-700">Transport:</span>
                                <div className="font-medium">${tour.price.priceBreakdown.transportation}</div>
                              </div>
                              <div>
                                <span className="text-amber-700">Guide:</span>
                                <div className="font-medium">${tour.price.priceBreakdown.guide}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold text-slate-900">Customer Reviews</h3>
                      <div className="flex items-center">
                        <Star className="w-5 h-5 fill-amber-400 text-amber-400 mr-1" />
                        <span className="font-medium mr-2">{tour.rating}</span>
                        <span className="text-slate-500">({tour.reviewCount} reviews)</span>
                      </div>
                    </div>
                    
                    <Card>
                      <CardContent className="p-6 text-center">
                        <div className="text-6xl mb-4">⭐</div>
                        <h4 className="text-lg font-medium text-slate-900 mb-2">No reviews yet</h4>
                        <p className="text-slate-500">Be the first to review this experience!</p>
                      </CardContent>
                    </Card>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold text-slate-900">${tour.price.base}</span>
                      <span className="text-slate-500 ml-2">per person</span>
                    </div>
                    <div className="text-sm text-slate-500">
                      Difficulty: <span className="capitalize font-medium">{tour.difficultyLevel}</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Select Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Travelers
                      </label>
                      <div className="flex items-center justify-between border border-slate-300 rounded-lg p-2">
                        <button
                          onClick={() => setTravelers(Math.max(1, travelers - 1))}
                          className="p-1 hover:bg-slate-100 rounded"
                          disabled={travelers <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-medium">{travelers}</span>
                        <button
                          onClick={() => setTravelers(Math.min(tour.groupSize.max, travelers + 1))}
                          className="p-1 hover:bg-slate-100 rounded"
                          disabled={travelers >= tour.groupSize.max}
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Max {tour.groupSize.max} travelers
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Total</span>
                      <span className="text-2xl font-bold text-slate-900">
                        ${tour.price.base * travelers}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="gold"
                    className="w-full h-12 mb-4"
                    onClick={handleBooking}
                    disabled={!selectedDate}
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Book Now
                  </Button>

                  <div className="text-center">
                    <p className="text-xs text-slate-500">
                      Free cancellation up to 24 hours before the tour
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Safety Info */}
              <Card className="mt-6">
                <CardContent className="p-4">
                  <div className="flex items-center mb-3">
                    <Shield className="w-5 h-5 text-green-500 mr-2" />
                    <span className="font-medium text-slate-900">Safety Guaranteed</span>
                  </div>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• DOT-accredited operator</li>
                    <li>• Licensed local guides</li>
                    <li>• Safety equipment provided</li>
                    <li>• 24/7 emergency support</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};