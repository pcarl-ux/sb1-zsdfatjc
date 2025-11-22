import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Star, Clock, Users, MapPin, Heart, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { allTours, categories } from '../data/mockData';

const priceRanges = [
  { label: 'All Prices', min: 0, max: 1000 },
  { label: 'Under $100', min: 0, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: '$200 - $300', min: 200, max: 300 },
  { label: 'Over $300', min: 300, max: 1000 }
];

const durations = [
  { label: 'Any Duration', min: 0, max: 30 },
  { label: '1-2 Days', min: 1, max: 2 },
  { label: '3-5 Days', min: 3, max: 5 },
  { label: '6+ Days', min: 6, max: 30 }
];

export const Experience: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0]);
  const [selectedDuration, setSelectedDuration] = useState(durations[0]);

  const filteredTours = allTours.filter(tour => {
    const matchesSearch = tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tour.destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tour.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || tour.category.name === selectedCategory;
    const matchesPrice = tour.price.base >= selectedPriceRange.min && tour.price.base <= selectedPriceRange.max;
    const matchesDuration = tour.duration >= selectedDuration.min && tour.duration <= selectedDuration.max;
    
    return matchesSearch && matchesCategory && matchesPrice && matchesDuration;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Adventure <span className="text-slate-900">Experiences</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            From thrilling mountain treks to immersive cultural experiences, discover authentic adventures 
            that create lasting memories without breaking the bank.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <Input
              placeholder="Search experiences, destinations, or activities..."
              icon={<Search className="w-5 h-5" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-14 text-lg bg-white/95 backdrop-blur-sm"
            />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">500+</div>
              <div className="text-white/80 text-sm">Experiences</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">4.8★</div>
              <div className="text-white/80 text-sm">Avg Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">$85</div>
              <div className="text-white/80 text-sm">Avg Price</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">10k+</div>
              <div className="text-white/80 text-sm">Happy Travelers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <Filter className="w-5 h-5 text-slate-600" />
            <span className="font-medium text-slate-900">Filter experiences:</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option>All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Price Range</label>
              <select
                value={selectedPriceRange.label}
                onChange={(e) => setSelectedPriceRange(priceRanges.find(range => range.label === e.target.value) || priceRanges[0])}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                {priceRanges.map((range) => (
                  <option key={range.label} value={range.label}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Duration</label>
              <select
                value={selectedDuration.label}
                onChange={(e) => setSelectedDuration(durations.find(duration => duration.label === e.target.value) || durations[0])}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                {durations.map((duration) => (
                  <option key={duration.label} value={duration.label}>
                    {duration.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Categories');
                  setSelectedPriceRange(priceRanges[0]);
                  setSelectedDuration(durations[0]);
                }}
                className="w-full"
              >
                Clear All
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {filteredTours.length} Experiences Found
            </h2>
            <p className="text-slate-600">
              Authentic adventures curated for budget-conscious travelers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <Card key={tour.id} hover className="group overflow-hidden h-full flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={tour.imageUrls[0]}
                    alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {tour.featured && (
                      <Badge variant="gold" className="text-xs">
                        Featured
                      </Badge>
                    )}
                    {tour.lastMinuteDeal && (
                      <Badge variant="danger" className="text-xs">
                        Last Minute Deal
                      </Badge>
                    )}
                    <Badge variant="default" className="text-xs">
                      {tour.category.name}
                    </Badge>
                  </div>

                  {/* Wishlist Button */}
                  <button className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
                    <Heart className="w-4 h-4 text-slate-600 hover:text-red-500" />
                  </button>

                  {/* Price */}
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2">
                    <div className="text-lg font-bold text-slate-900">
                      ${tour.price.base}
                    </div>
                    <div className="text-xs text-slate-600">per person</div>
                  </div>
                </div>

                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="mb-3">
                    <div className="flex items-center text-sm text-slate-500 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {tour.destination.name}, {tour.destination.country}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
                      {tour.title}
                    </h3>
                    <p className="text-slate-600 text-sm line-clamp-3">
                      {tour.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {tour.duration} days
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {tour.groupSize.max} max
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1 fill-amber-400 text-amber-400" />
                      {tour.rating}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {tour.highlights.slice(0, 3).map((highlight, index) => (
                        <span
                          key={index}
                          className="text-xs bg-amber-50 text-amber-700 px-2 py-1 rounded-full"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto">
                    <Link to={`/tour/${tour.id}`}>
                      <Button variant="outline" className="w-full group-hover:bg-amber-50 group-hover:border-amber-200">
                        View Details
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTours.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🎒</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No experiences found</h3>
              <p className="text-slate-600 mb-6">Try adjusting your search or filter criteria</p>
              <Button variant="gold" onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All Categories');
                setSelectedPriceRange(priceRanges[0]);
                setSelectedDuration(durations[0]);
              }}>
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of travelers who have discovered authentic experiences 
            through our carefully curated adventures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg">
              Book Your Adventure
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-slate-900" asChild>
              <Link to="/partner-onboarding">
                Become a Partner
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};