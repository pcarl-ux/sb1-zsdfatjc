import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Users, MapPin, Heart, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { featuredTours } from '../../data/mockData';

export const FeaturedTours: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Featured <span className="text-amber-500">Adventures</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Handpicked experiences that offer the perfect blend of adventure, authenticity, and affordability.
            Book your next unforgettable journey today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredTours.map((tour) => (
            <Card
              key={tour.id}
              hover
              className="group overflow-hidden h-full flex flex-col"
            >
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
                      Last Minute
                    </Badge>
                  )}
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
                    {tour.rating} ({tour.reviewCount})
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

        <div className="text-center mt-12">
          <Button variant="gold" size="lg">
            Explore All Adventures
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};