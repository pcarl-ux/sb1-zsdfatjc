export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  imageUrl: string;
  description: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  tourCount: number;
  startingPrice: number;
}

export interface Tour {
  id: string;
  title: string;
  destination: Destination;
  category: TourCategory;
  description: string;
  highlights: string[];
  imageUrls: string[];
  duration: number; // days
  groupSize: {
    min: number;
    max: number;
  };
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  price: {
    base: number;
    currency: string;
    priceBreakdown: PriceBreakdown;
  };
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  accommodation: AccommodationType;
  transportation: TransportationType;
  vendor: TourVendor;
  rating: number;
  reviewCount: number;
  availability: AvailabilitySlot[];
  tags: string[];
  featured: boolean;
  lastMinuteDeal: boolean;
}

export interface TourCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface PriceBreakdown {
  accommodation: number;
  meals: number;
  activities: number;
  transportation: number;
  guide: number;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
  meals: string[];
  accommodation: string;
}

export interface AccommodationType {
  type: 'tent' | 'hostel' | 'guesthouse' | 'homestay';
  name: string;
  description: string;
  amenities: string[];
}

export interface TransportationType {
  type: 'shared_bus' | 'van' | 'jeepney' | 'boat' | 'walking';
  description: string;
}

export interface TourVendor {
  id: string;
  name: string;
  logo: string;
  rating: number;
  verified: boolean;
  yearsInBusiness: number;
  specialties: string[];
}

export interface AvailabilitySlot {
  id: string;
  startDate: string;
  endDate: string;
  availableSpots: number;
  totalSpots: number;
  price: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  country: string;
  profileImage?: string;
  preferences: TravelPreferences;
  bookings: Booking[];
  wishlist: string[]; // tour IDs
  reviews: Review[];
}

export interface TravelPreferences {
  budgetRange: {
    min: number;
    max: number;
  };
  preferredDifficulty: string[];
  accommodationPreferences: string[];
  interests: string[];
}

export interface Booking {
  id: string;
  tourId: string;
  tour: Tour;
  userId: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  bookingDate: string;
  travelDate: string;
  travelers: number;
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  specialRequests?: string;
  qrCode?: string;
}

export interface Review {
  id: string;
  tourId: string;
  userId: string;
  user: {
    firstName: string;
    lastName: string;
    profileImage?: string;
  };
  rating: number;
  title: string;
  content: string;
  images: string[];
  date: string;
  verified: boolean;
  helpful: number;
}

export interface EscrowTransaction {
  id: string;
  type: 'booking' | 'onboarding_fee' | 'subscription';
  bookingId?: string;
  partnerId?: string;
  totalAmount: number;
  platformFee: number;
  partnerAmount: number;
  onboardingFee?: number;
  status: 'held' | 'released' | 'refunded' | 'completed';
  stripePaymentIntentId?: string;
  releaseDate?: string;
  createdAt: string;
}

export interface PartnerPayout {
  id: string;
  partnerId: string;
  escrowTransactionId: string;
  amount: number;
  stripeTransferId?: string;
  status: 'pending' | 'completed' | 'failed';
  payoutDate?: string;
  createdAt: string;
}

export interface PartnerOnboarding {
  id: string;
  businessName: string;
  contactEmail: string;
  phone: string;
  businessType: 'individual' | 'company' | 'non_profit';
  registrationNumber?: string;
  taxId?: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  bankAccount: {
    accountHolderName: string;
    accountNumber: string;
    routingNumber: string;
    bankName: string;
  };
  documents: {
    businessLicense?: string;
    taxCertificate?: string;
    insuranceCertificate?: string;
  };
  onboardingFee: number;
  subscriptionPlan: 'basic' | 'premium' | 'enterprise';
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  stripeAccountId?: string;
  createdAt: string;
  approvedAt?: string;
}

export interface SearchFilters {
  destination?: string;
  category?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  duration?: {
    min: number;
    max: number;
  };
  difficultyLevel?: string[];
  accommodation?: string[];
  groupSize?: {
    min: number;
    max: number;
  };
  dateRange?: {
    start: string;
    end: string;
  };
  tags?: string[];
}