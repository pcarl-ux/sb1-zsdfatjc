import { Destination, Tour, TourCategory, User } from '../types';

export const categories: TourCategory[] = [
  { id: '1', name: 'Adventure', icon: '🏔️', description: 'Thrilling outdoor experiences' },
  { id: '2', name: 'Cultural', icon: '🏛️', description: 'Immerse in local traditions' },
  { id: '3', name: 'Nature', icon: '🌿', description: 'Explore pristine landscapes' },
  { id: '4', name: 'Beach', icon: '🏖️', description: 'Coastal adventures' },
  { id: '5', name: 'Mountain', icon: '⛰️', description: 'High altitude experiences' },
  { id: '6', name: 'Wildlife', icon: '🦎', description: 'Close encounters with nature' },
];

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Banaue Rice Terraces',
    country: 'Philippines',
    region: 'Luzon',
    imageUrl: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Ancient rice terraces carved into mountains by the Ifugao people',
    coordinates: { lat: 16.9249, lng: 121.0583 },
    tourCount: 8,
    startingPrice: 120
  },
  {
    id: '2',
    name: 'Siquijor Island',
    country: 'Philippines',
    region: 'Visayas',
    imageUrl: 'https://images.pexels.com/photos/1319515/pexels-photo-1319515.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Mystical island known for its enchanting beaches and healing traditions',
    coordinates: { lat: 9.2136, lng: 123.5186 },
    tourCount: 12,
    startingPrice: 85
  },
  {
    id: '3',
    name: 'Sagada',
    country: 'Philippines',
    region: 'Luzon',
    imageUrl: 'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Mountain town famous for hanging coffins and cave exploration',
    coordinates: { lat: 17.0833, lng: 120.9167 },
    tourCount: 15,
    startingPrice: 95
  },
  {
    id: '4',
    name: 'Batad',
    country: 'Philippines',
    region: 'Luzon',
    imageUrl: 'https://images.pexels.com/photos/2132029/pexels-photo-2132029.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Amphitheater-shaped rice terraces in a remote mountain village',
    coordinates: { lat: 16.8833, lng: 121.1000 },
    tourCount: 6,
    startingPrice: 140
  },
];

export const featuredTours: Tour[] = [
  {
    id: '1',
    title: '3-Day Banaue Rice Terraces Adventure',
    destination: destinations[0],
    category: categories[0],
    description: 'Explore the 2000-year-old rice terraces, trek through villages, and experience Ifugao culture. Stay in traditional homestays and witness breathtaking sunrise views.',
    highlights: [
      'UNESCO World Heritage Site exploration',
      'Ifugao cultural immersion',
      'Traditional homestay accommodation',
      'Guided village treks',
      'Sunrise viewpoint photography'
    ],
    imageUrls: [
      'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2132029/pexels-photo-2132029.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    duration: 3,
    groupSize: { min: 4, max: 12 },
    difficultyLevel: 'intermediate',
    price: {
      base: 120,
      currency: 'USD',
      priceBreakdown: {
        accommodation: 30,
        meals: 25,
        activities: 35,
        transportation: 20,
        guide: 10
      }
    },
    inclusions: [
      'Round-trip transportation from Manila',
      '2 nights homestay accommodation',
      'All meals (traditional Filipino cuisine)',
      'Licensed local guide',
      'Entrance fees to all sites',
      'Cultural activities and demonstrations'
    ],
    exclusions: [
      'Personal expenses',
      'Travel insurance',
      'Tips for guides',
      'Alcoholic beverages'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Journey to Banaue',
        description: 'Early morning departure from Manila, scenic mountain drive, arrival and orientation',
        activities: ['Travel to Banaue', 'Check-in to homestay', 'Village orientation walk'],
        meals: ['Lunch', 'Dinner'],
        accommodation: 'Traditional Ifugao homestay'
      },
      {
        day: 2,
        title: 'Rice Terraces Exploration',
        description: 'Full day exploring the terraces, learning about Ifugao farming techniques',
        activities: ['Sunrise viewing', 'Terraces trekking', 'Cultural demonstrations', 'Village interactions'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Traditional Ifugao homestay'
      },
      {
        day: 3,
        title: 'Return to Manila',
        description: 'Final exploration and return journey',
        activities: ['Morning trek', 'Souvenir shopping', 'Return journey'],
        meals: ['Breakfast', 'Lunch'],
        accommodation: 'N/A'
      }
    ],
    accommodation: {
      type: 'homestay',
      name: 'Traditional Ifugao Homestay',
      description: 'Authentic wooden houses with basic amenities, shared bathrooms',
      amenities: ['Shared bathroom', 'Traditional meals', 'Cultural immersion', 'Local guides']
    },
    transportation: {
      type: 'shared_bus',
      description: 'Comfortable air-conditioned bus with experienced mountain drivers'
    },
    vendor: {
      id: '1',
      name: 'Mountain Heritage Tours',
      logo: '🏔️',
      rating: 4.8,
      verified: true,
      yearsInBusiness: 8,
      specialties: ['Cultural Tours', 'Mountain Adventures', 'Heritage Sites']
    },
    rating: 4.7,
    reviewCount: 89,
    availability: [
      {
        id: '1a',
        startDate: '2024-02-15',
        endDate: '2024-02-17',
        availableSpots: 6,
        totalSpots: 12,
        price: 120
      },
      {
        id: '1b',
        startDate: '2024-02-22',
        endDate: '2024-02-24',
        availableSpots: 10,
        totalSpots: 12,
        price: 120
      }
    ],
    tags: ['UNESCO', 'Cultural Heritage', 'Homestay', 'Trekking', 'Photography'],
    featured: true,
    lastMinuteDeal: false
  },
  {
    id: '2',
    title: '4-Day Siquijor Island Mystical Experience',
    destination: destinations[1],
    category: categories[1],
    description: 'Discover the enchanting island of Siquijor with its pristine beaches, mystical caves, and traditional healing practices. Camp under the stars and explore hidden waterfalls.',
    highlights: [
      'Beach camping experience',
      'Traditional healing sessions',
      'Mystical caves exploration',
      'Hidden waterfalls trekking',
      'Local fishing village visits'
    ],
    imageUrls: [
      'https://images.pexels.com/photos/1319515/pexels-photo-1319515.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1430676/pexels-photo-1430676.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1078981/pexels-photo-1078981.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    duration: 4,
    groupSize: { min: 6, max: 16 },
    difficultyLevel: 'beginner',
    price: {
      base: 85,
      currency: 'USD',
      priceBreakdown: {
        accommodation: 20,
        meals: 20,
        activities: 25,
        transportation: 15,
        guide: 5
      }
    },
    inclusions: [
      'Ferry transfers',
      'Beach camping equipment',
      'All meals (local cuisine)',
      'Island hopping tours',
      'Entrance fees',
      'Local guide services'
    ],
    exclusions: [
      'Airfare to Dumaguete',
      'Personal equipment',
      'Travel insurance',
      'Alcoholic beverages',
      'Spa treatments'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival and Beach Setup',
        description: 'Ferry to Siquijor, beach camp setup, evening orientation',
        activities: ['Ferry transfer', 'Beach camping setup', 'Swimming', 'Sunset viewing'],
        meals: ['Lunch', 'Dinner'],
        accommodation: 'Beach camping'
      },
      {
        day: 2,
        title: 'Island Discovery',
        description: 'Full day exploring waterfalls, caves, and healing centers',
        activities: ['Cambugahay Falls', 'Cave exploration', 'Healing center visit', 'Beach time'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Beach camping'
      },
      {
        day: 3,
        title: 'Cultural Immersion',
        description: 'Visit local villages, traditional fishing, mystical experiences',
        activities: ['Village visits', 'Traditional fishing', 'Local market tour', 'Cultural show'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Beach camping'
      },
      {
        day: 4,
        title: 'Departure',
        description: 'Final beach activities and departure',
        activities: ['Beach cleanup', 'Final swim', 'Departure preparations'],
        meals: ['Breakfast', 'Lunch'],
        accommodation: 'N/A'
      }
    ],
    accommodation: {
      type: 'tent',
      name: 'Beach Camping',
      description: 'Professional camping tents on pristine beach locations',
      amenities: ['Beach access', 'Shared facilities', 'Camping equipment', 'Bonfire area']
    },
    transportation: {
      type: 'boat',
      description: 'Ferry transfers and boat tours around the island'
    },
    vendor: {
      id: '2',
      name: 'Island Spirit Adventures',
      logo: '🏝️',
      rating: 4.6,
      verified: true,
      yearsInBusiness: 5,
      specialties: ['Island Tours', 'Beach Camping', 'Cultural Experiences']
    },
    rating: 4.5,
    reviewCount: 67,
    availability: [
      {
        id: '2a',
        startDate: '2024-02-20',
        endDate: '2024-02-23',
        availableSpots: 8,
        totalSpots: 16,
        price: 85
      }
    ],
    tags: ['Island', 'Beach Camping', 'Cultural', 'Mystical', 'Waterfalls'],
    featured: true,
    lastMinuteDeal: true
  },
  {
    id: '3',
    title: '5-Day Sagada Cave & Mountain Adventure',
    destination: destinations[2],
    category: categories[0],
    description: 'Experience Sagada\'s famous hanging coffins, explore underground caves, and trek through pine forests. Stay in cozy mountain lodges and enjoy cool weather.',
    highlights: [
      'Hanging coffins viewing',
      'Underground cave exploration',
      'Pine forest trekking',
      'Mountain lodge accommodation',
      'Local Igorot cultural experiences'
    ],
    imageUrls: [
      'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1438404/pexels-photo-1438404.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    duration: 5,
    groupSize: { min: 4, max: 10 },
    difficultyLevel: 'intermediate',
    price: {
      base: 95,
      currency: 'USD',
      priceBreakdown: {
        accommodation: 25,
        meals: 25,
        activities: 30,
        transportation: 10,
        guide: 5
      }
    },
    inclusions: [
      'Mountain lodge accommodation',
      'All meals (local specialties)',
      'Cave exploration equipment',
      'Licensed cave guides',
      'All entrance fees',
      'Cultural site visits'
    ],
    exclusions: [
      'Transportation to Baguio',
      'Personal equipment',
      'Travel insurance',
      'Tips for guides',
      'Personal expenses'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Sagada',
        description: 'Travel to Sagada, check-in, and evening orientation',
        activities: ['Travel to Sagada', 'Lodge check-in', 'Town orientation', 'Welcome dinner'],
        meals: ['Dinner'],
        accommodation: 'Mountain lodge'
      },
      {
        day: 2,
        title: 'Cave Exploration',
        description: 'Full day cave spelunking adventure',
        activities: ['Sumaguing Cave exploration', 'Underground river', 'Cave formations study'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Mountain lodge'
      },
      {
        day: 3,
        title: 'Hanging Coffins & Cultural Sites',
        description: 'Visit famous hanging coffins and learn about Igorot traditions',
        activities: ['Hanging coffins viewing', 'Cultural center visit', 'Traditional crafts workshop'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Mountain lodge'
      },
      {
        day: 4,
        title: 'Mountain Trekking',
        description: 'Trek through pine forests and mountain trails',
        activities: ['Pine forest trekking', 'Mountain photography', 'Local village visits'],
        meals: ['Breakfast', 'Lunch', 'Dinner'],
        accommodation: 'Mountain lodge'
      },
      {
        day: 5,
        title: 'Departure',
        description: 'Final activities and departure',
        activities: ['Morning hike', 'Souvenir shopping', 'Departure'],
        meals: ['Breakfast', 'Lunch'],
        accommodation: 'N/A'
      }
    ],
    accommodation: {
      type: 'guesthouse',
      name: 'Mountain Lodge',
      description: 'Cozy mountain lodges with fireplace and mountain views',
      amenities: ['Private rooms', 'Hot shower', 'Fireplace', 'Mountain views', 'Wi-Fi']
    },
    transportation: {
      type: 'van',
      description: 'Comfortable vans for mountain transportation'
    },
    vendor: {
      id: '3',
      name: 'Mountain Explorer Tours',
      logo: '⛰️',
      rating: 4.9,
      verified: true,
      yearsInBusiness: 12,
      specialties: ['Cave Adventures', 'Mountain Trekking', 'Cultural Tours']
    },
    rating: 4.8,
    reviewCount: 124,
    availability: [
      {
        id: '3a',
        startDate: '2024-02-25',
        endDate: '2024-02-29',
        availableSpots: 4,
        totalSpots: 10,
        price: 95
      }
    ],
    tags: ['Caves', 'Hanging Coffins', 'Mountain', 'Trekking', 'Cultural Heritage'],
    featured: true,
    lastMinuteDeal: false
  }
];

export const allTours: Tour[] = [
  ...featuredTours,
  // Add more tours for variety
  {
    id: '4',
    title: '2-Day Batad Amphitheater Rice Terraces Trek',
    destination: destinations[3],
    category: categories[2],
    description: 'Hike to the stunning amphitheater-shaped rice terraces of Batad, one of the most photographed spots in the Philippines.',
    highlights: [
      'Amphitheater rice terraces',
      'Tappiya Falls swimming',
      'Traditional village stay',
      'Photography opportunities',
      'Local farming experience'
    ],
    imageUrls: [
      'https://images.pexels.com/photos/2132029/pexels-photo-2132029.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    duration: 2,
    groupSize: { min: 2, max: 8 },
    difficultyLevel: 'advanced',
    price: {
      base: 140,
      currency: 'USD',
      priceBreakdown: {
        accommodation: 35,
        meals: 30,
        activities: 45,
        transportation: 20,
        guide: 10
      }
    },
    inclusions: [
      'Transportation from Banaue',
      '1 night homestay',
      'All meals',
      'Local guide',
      'Entrance fees',
      'Trekking permits'
    ],
    exclusions: [
      'Transportation to Banaue',
      'Personal trekking gear',
      'Travel insurance',
      'Personal expenses'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Trek to Batad',
        description: 'Journey to Batad saddle point and trek down to the village',
        activities: ['Travel to Batad saddle', 'Trek to village', 'Homestay check-in', 'Village exploration'],
        meals: ['Lunch', 'Dinner'],
        accommodation: 'Traditional homestay'
      },
      {
        day: 2,
        title: 'Terraces & Return',
        description: 'Explore terraces and waterfalls, then return journey',
        activities: ['Rice terraces tour', 'Tappiya Falls trek', 'Swimming', 'Return journey'],
        meals: ['Breakfast', 'Lunch'],
        accommodation: 'N/A'
      }
    ],
    accommodation: {
      type: 'homestay',
      name: 'Batad Village Homestay',
      description: 'Basic accommodation in the heart of the terraces',
      amenities: ['Shared bathroom', 'Traditional meals', 'Village immersion']
    },
    transportation: {
      type: 'jeepney',
      description: 'Local jeepney and trekking transport'
    },
    vendor: {
      id: '1',
      name: 'Mountain Heritage Tours',
      logo: '🏔️',
      rating: 4.8,
      verified: true,
      yearsInBusiness: 8,
      specialties: ['Cultural Tours', 'Mountain Adventures', 'Heritage Sites']
    },
    rating: 4.6,
    reviewCount: 43,
    availability: [
      {
        id: '4a',
        startDate: '2024-03-01',
        endDate: '2024-03-02',
        availableSpots: 6,
        totalSpots: 8,
        price: 140
      }
    ],
    tags: ['Rice Terraces', 'Trekking', 'Photography', 'Waterfall', 'Adventure'],
    featured: false,
    lastMinuteDeal: false
  }
];

export const sampleUser: User = {
  id: '1',
  email: 'john.doe@example.com',
  firstName: 'John',
  lastName: 'Doe',
  phone: '+1234567890',
  country: 'Philippines',
  profileImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  preferences: {
    budgetRange: { min: 50, max: 300 },
    preferredDifficulty: ['beginner', 'intermediate'],
    accommodationPreferences: ['homestay', 'guesthouse'],
    interests: ['Cultural', 'Nature', 'Adventure']
  },
  bookings: [],
  wishlist: ['1', '2'],
  reviews: []
};