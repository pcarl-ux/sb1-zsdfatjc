import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, Users, Clock, Filter } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { destinations } from '../data/mockData';

const regions = ['All Regions', 'Luzon', 'Visayas', 'Mindanao', 'International'];

export const Destinations: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');

  const filteredDestinations = destinations.filter(destination => {
    const matchesSearch = destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         destination.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All Regions' || destination.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Discover Hidden <span className="text-slate-900">Destinations</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Explore breathtaking locations that most travelers never see. Each destination offers 
            authentic experiences and unforgettable adventures off the beaten path.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <Input
              placeholder="Search destinations..."
              icon={<Search className="w-5 h-5" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-14 text-lg bg-white/95 backdrop-blur-sm"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-white/80">Hidden Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-white/80">Unique Experiences</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">10k+</div>
              <div className="text-white/80">Happy Travelers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-slate-600" />
              <span className="font-medium text-slate-900">Filter by region:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedRegion === region
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-amber-100 hover:text-amber-700'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {filteredDestinations.length} Destinations Found
            </h2>
            <p className="text-slate-600">
              Discover authentic experiences in these carefully curated locations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredDestinations.map((destination) => (
              <Card key={destination.id} hover className="group overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={destination.imageUrl}
                    alt={destination.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center text-sm mb-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {destination.country}
                    </div>
                    <h3 className="text-lg font-semibold">{destination.name}</h3>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="gold" className="text-xs">
                      {destination.region}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                    {destination.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-slate-500">
                      <Users className="w-4 h-4 mr-1" />
                      {destination.tourCount} experiences
                    </div>
                    <div className="flex items-center text-sm text-amber-600">
                      <Star className="w-4 h-4 mr-1 fill-current" />
                      4.8 (124 reviews)
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-amber-600 font-semibold">
                      From ${destination.startingPrice}
                    </div>
                    <Link to="/experience">
                      <Button variant="outline" size="sm" className="group-hover:bg-amber-50 group-hover:border-amber-200">
                        Explore
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🗺️</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No destinations found</h3>
              <p className="text-slate-600 mb-6">Try adjusting your search or filter criteria</p>
              <Button variant="gold" onClick={() => {setSearchQuery(''); setSelectedRegion('All Regions');}}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Don't See Your Dream Destination?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            We're always adding new hidden gems to our collection. 
            Suggest a destination and help fellow travelers discover something amazing.
          </p>
          <Button variant="gold" size="lg">
            Suggest a Destination
          </Button>
        </div>
      </section>
    </div>
  );
};