import React from 'react';
import { Heart, Shield, Globe, Users, Award, Target, Calendar, MapPin } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Link } from 'react-router-dom';

const values = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Authentic Experiences',
    description: 'We believe travel should connect you with local communities and authentic cultural experiences, not tourist traps.',
    color: 'text-red-500'
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Sustainable Tourism',
    description: 'Our tours support local economies and promote responsible travel practices that preserve destinations for future generations.',
    color: 'text-green-500'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Safety First',
    description: 'Every tour operator is DOT-accredited with proper safety certifications. Your safety is our top priority on every adventure.',
    color: 'text-blue-500'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Community Focused',
    description: 'We work directly with local communities to ensure tourism benefits everyone, creating meaningful connections between travelers and locals.',
    color: 'text-purple-500'
  }
];

const timeline = [
  {
    year: '2025',
    title: 'The Idea',
    description: 'Founded by backpackers who wanted to make authentic travel accessible to everyone, not just budget travelers.'
  },
  {
    year: '2025',
    title: 'First Partners',
    description: 'Partnered with 10 local tour operators in the Philippines, focusing on off-the-beaten-path destinations.'
  },
  {
    year: '2026',
    title: 'Platform Launch',
    description: 'Launched our marketplace with 50+ unique experiences across Southeast Asia.'
  },
  {
    year: '2026',
    title: 'Global Expansion',
    description: 'Expanded to 25 countries with 200+ verified tour operators and 500+ authentic experiences.'
  },
  {
    year: '2026',
    title: 'Community Growth',
    description: 'Reached 10,000+ happy travelers and became the go-to platform for affordable adventure travel.'
  }
];

const team = [
  {
    name: 'Carl Pido',
    role: 'CEO, CPO & Founder',
    image: '/FB_IMG_1759740537445.jpg',
    bio: 'An avid backpack shared solo traveler for more than 15 years sharing trips with strangers. Builds the business niche, identity, strategy and platform.'
  },
  {
    name: '<PLACEHOLDER>',
    role: 'Head of Partnerships, User Acquisition & Management',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Shared Tour Operations expert with experience in hospitality and tourism. Ensures every experience meets our quality standards.'
  },
  {
    name: '<PLACEHOLDER>',
    role: 'Technical Co-Founder',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Tech entrepreneur who built scalable platforms for the travel industry. Loves combining technology with adventure.'
  },
  {
    name: '<PLACEHOLDER>',
    role: 'Head of HR & Accounting',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Marketing strategist for operations in the travel industry. Loves building relationships through adventure.'
  }
];

const awards = [
  {
    title: 'Best Travel Startup 2026',
    organization: 'Travel Tech Awards',
    description: 'Recognized for innovation in affordable adventure travel'
  },
  {
    title: 'Sustainable Tourism Award',
    organization: 'Global Tourism Council',
    description: 'Honored for promoting responsible travel practices'
  },
  {
    title: 'Customer Choice Award',
    organization: 'TravelReviews.com',
    description: 'Highest rated platform for authentic travel experiences'
  }
];

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-slate-900">TrotPlanet</span>
          </h1>
          <p className="text-xl text-white/90 leading-relaxed">
            We're on a mission to democratize adventure travel by connecting budget-conscious 
            travelers with authentic, off-the-beaten-path experiences worldwide.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Travel shouldn't be a luxury reserved for the wealthy. We believe everyone deserves 
                to explore the world's hidden gems, connect with local communities, and create 
                life-changing memories without breaking the bank.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                That's why we've built a marketplace that focuses exclusively on affordable, 
                authentic adventures - from tent camping under the stars to staying in traditional 
                homestays with local families.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Travelers exploring together"
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-2xl font-bold text-amber-500 mb-1">10,000+</div>
                <div className="text-slate-600">Happy Travelers</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              These principles guide everything we do, from selecting tour partners 
              to designing our platform experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-6 ${value.color}`}>
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-slate-600">
              From a simple idea to a global platform connecting travelers with authentic experiences
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-amber-200"></div>
            
            {timeline.map((item, index) => (
              <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                      <Badge variant="gold" className="mb-3">
                        {item.year}
                      </Badge>
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-slate-600">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Passionate travelers and tech experts working together to make authentic 
              adventures accessible to everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-amber-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Recognition & Awards
            </h2>
            <p className="text-xl text-slate-600">
              We're honored to be recognized by industry leaders and our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <Card key={index} className="text-center p-8 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 mb-6">
                    <Award className="w-8 h-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {award.title}
                  </h3>
                  <p className="text-amber-600 font-medium mb-3">
                    {award.organization}
                  </p>
                  <p className="text-slate-600">
                    {award.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-slate-300">
              Growing community of travelers and partners worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-400 mb-2">500+</div>
              <div className="text-slate-300">Unique Experiences</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-400 mb-2">50+</div>
              <div className="text-slate-300">Destinations</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-400 mb-2">200+</div>
              <div className="text-slate-300">Verified Partners</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-400 mb-2">4.8★</div>
              <div className="text-slate-300">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Whether you're a traveler seeking authentic adventures or a tour operator 
            wanting to share your local expertise, we'd love to have you aboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg" asChild>
              <Link to="/signup">
                Start Your Adventure
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://trotplanet.com/partner-onboarding">
                Become a Partner
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};