import React from 'react';
import { Shield, DollarSign, Globe, Heart, Users, Award } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

const features = [
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: 'Affordable Adventures',
    description: 'Experience authentic travel without breaking the bank. All our tours focus on shared accommodations and local transportation to keep costs low.',
    color: 'text-green-600'
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Off the Beaten Path',
    description: 'Discover hidden gems and pristine destinations that mass tourism hasn\'t reached. Explore places only locals know about.',
    color: 'text-blue-600'
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Authentic Experiences',
    description: 'Connect with local communities, stay in traditional accommodations, and participate in cultural activities that create lasting memories.',
    color: 'text-red-600'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Small Groups',
    description: 'Join intimate groups of like-minded travelers. Our small group sizes ensure personalized attention and meaningful connections.',
    color: 'text-purple-600'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Safety First',
    description: 'All our tour operators are DOT-accredited with proper safety certifications. Your safety is our top priority on every adventure.',
    color: 'text-amber-600'
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: 'Verified Operators',
    description: 'Every tour operator goes through our rigorous verification process. Only the best local experts make it to our platform.',
    color: 'text-indigo-600'
  }
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Choose <span className="text-amber-500">TrotPlanet</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We're not just another booking platform. We're your gateway to authentic, 
            affordable adventures that transform the way you travel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-0 bg-white"
            >
              <CardContent className="p-8 text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-6 group-hover:scale-110 transition-transform duration-300 ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-amber-500 mb-2">500+</div>
              <div className="text-slate-600">Unique Tours</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-500 mb-2">50+</div>
              <div className="text-slate-600">Destinations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-500 mb-2">10k+</div>
              <div className="text-slate-600">Happy Travelers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-500 mb-2">4.8★</div>
              <div className="text-slate-600">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};