import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const Hero: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Beautiful mountain landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Adventure Awaits
            <span className="block text-amber-400">Off the Beaten Path</span>
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Discover authentic, affordable travel experiences in hidden gems worldwide. 
            Connect with local communities and create unforgettable memories.
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <Input
                placeholder="Where do you want to explore?"
                icon={<MapPin className="w-5 h-5" />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12"
              />
            </div>
            <div>
              <Input
                type="date"
                placeholder="When?"
                icon={<Calendar className="w-5 h-5" />}
                className="h-12"
              />
            </div>
            <div>
              <Button variant="gold" size="lg" className="w-full h-12">
                <Search className="w-5 h-5 mr-2" />
                Explore
              </Button>
            </div>
          </div>
          
          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            {['Adventure', 'Cultural', 'Nature', 'Beach', 'Mountain', 'Wildlife'].map((filter) => (
              <button
                key={filter}
                className="px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded-full hover:bg-amber-100 hover:text-amber-700 transition-colors"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-400 mb-2">500+</div>
            <div className="text-white/80">Unique Experiences</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-400 mb-2">50+</div>
            <div className="text-white/80">Hidden Destinations</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-400 mb-2">10k+</div>
            <div className="text-white/80">Happy Travelers</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full p-1">
          <div className="w-1 h-3 bg-white/70 rounded-full mx-auto animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};