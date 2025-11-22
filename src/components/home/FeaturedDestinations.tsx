import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { destinations } from '../../data/mockData';

export const FeaturedDestinations: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Discover Hidden <span className="text-amber-500">Destinations</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Explore breathtaking locations that most travelers never see. 
            Each destination offers authentic experiences and unforgettable adventures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((destination) => (
            <Card
              key={destination.id}
              hover
              className="group overflow-hidden"
            >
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
              </div>
              <CardContent className="p-4">
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {destination.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">
                    {destination.tourCount} experiences
                  </div>
                  <div className="text-amber-600 font-semibold">
                    From ${destination.startingPrice}
                  </div>
                </div>
                <Link to="/experience">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full mt-3 group-hover:bg-amber-50 group-hover:border-amber-200"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/destinations">
            <Button variant="gold" size="lg">
              View All Destinations
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};