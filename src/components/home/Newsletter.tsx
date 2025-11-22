import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section className="py-16 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <Mail className="w-16 h-16 text-white mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Never Miss an Adventure
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Subscribe to our newsletter and be the first to know about new destinations, 
            exclusive deals, and travel tips from fellow adventurers.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 bg-white/95 border-white/20"
              required
            />
            <Button type="submit" variant="default" size="lg" className="bg-slate-900 hover:bg-slate-800 h-12 px-8">
              <Send className="w-4 h-4 mr-2" />
              Subscribe
            </Button>
          </div>
          <p className="text-white/80 text-sm mt-4">
            Join 10,000+ travelers. Unsubscribe anytime.
          </p>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-white">
          <div>
            <h4 className="font-semibold mb-2">🌟 Exclusive Deals</h4>
            <p className="text-sm text-white/80">Get first access to limited-time offers and special discounts</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">📍 New Destinations</h4>
            <p className="text-sm text-white/80">Be the first to explore newly added hidden gems</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">💡 Travel Tips</h4>
            <p className="text-sm text-white/80">Learn from experienced travelers and local experts</p>
          </div>
        </div>
      </div>
    </section>
  );
};