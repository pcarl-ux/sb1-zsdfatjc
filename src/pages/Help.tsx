import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight, MessageCircle, Phone, Mail, Clock, Shield, CreditCard, MapPin, Users, Calendar, Star, ArrowRight, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';

const popularTopics = [
  {
    icon: <CreditCard className="w-6 h-6" />,
    title: 'Booking & Payment',
    description: 'How to book, payment methods, and billing questions',
    articles: 12,
    color: 'text-blue-600'
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: 'Cancellation & Refunds',
    description: 'Cancellation policies, refund process, and modifications',
    articles: 8,
    color: 'text-red-600'
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Travel Requirements',
    description: 'Visa requirements, travel documents, and safety guidelines',
    articles: 15,
    color: 'text-green-600'
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Group Bookings',
    description: 'Special rates, group policies, and custom arrangements',
    articles: 6,
    color: 'text-purple-600'
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Safety & Insurance',
    description: 'Travel insurance, safety measures, and emergency procedures',
    articles: 10,
    color: 'text-amber-600'
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: 'Reviews & Ratings',
    description: 'How to leave reviews, rating system, and feedback',
    articles: 5,
    color: 'text-indigo-600'
  }
];

const faqData = [
  {
    category: 'Booking & Payment',
    questions: [
      {
        question: 'How do I book an experience on TrotPlanet?',
        answer: 'Booking is simple! Browse our experiences, select your preferred dates and group size, then click "Book Now". You\'ll be guided through a secure checkout process where you can pay with credit card, PayPal, or other supported payment methods.'
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and local payment methods depending on your location. All payments are processed securely through our encrypted payment system.'
      },
      {
        question: 'When will I be charged for my booking?',
        answer: 'For most experiences, you\'ll be charged immediately upon booking confirmation. Some tours may require only a deposit upfront with the balance due closer to your travel date. This will be clearly indicated during the booking process.'
      },
      {
        question: 'Can I modify my booking after confirmation?',
        answer: 'Modifications depend on the specific tour operator\'s policy and availability. Contact our customer service team as soon as possible, and we\'ll help you make changes if possible. Some modifications may incur additional fees.'
      }
    ]
  },
  {
    category: 'Cancellation & Refunds',
    questions: [
      {
        question: 'What is your cancellation policy?',
        answer: 'Our cancellation policy varies by tour operator, but here are the general guidelines: \n✅ **Free Cancellation**: Most tours offer free cancellation up to 24-48 hours before departure \n⏰ **7+ Days Before**: Usually full refund minus processing fees \n⚠️ **48 Hours Before**: Partial refund (typically 50%) \n❌ **24 Hours Before**: Usually non-refundable \nNOTE: Check your booking confirmation for specific terms. Weather-related cancellations by operators result in full refunds.'
      },
      {
        question: 'How do I cancel my booking?',
        answer: 'You can cancel your booking through your account dashboard or by contacting our customer service team at support@trotplanet.com. We recommend canceling as early as possible to maximize your refund eligibility.'
      },
      {
        question: 'How long do refunds take to process?',
        answer: 'Refunds are typically processed within 5-10 business days after cancellation approval. The time it takes to appear in your account depends on your payment method and bank processing times.'
      },
      {
        question: 'What happens if the tour operator cancels my trip?',
        answer: 'If a tour operator cancels your trip, you\'ll receive a full refund or the option to reschedule to another available date. We\'ll notify you immediately and our customer service team will assist with rebooking or processing your refund.'
      }
    ]
  },
  {
    category: 'Travel Requirements',
    questions: [
      {
        question: 'Do I need a visa for my destination?',
        answer: 'Visa requirements vary by destination and your nationality. We provide general guidance, but it\'s your responsibility to ensure you have proper travel documents. Check with the relevant embassy or consulate for the most current requirements.'
      },
      {
        question: 'What should I pack for my adventure?',
        answer: 'Each experience includes a detailed packing list in your booking confirmation. Generally, bring comfortable walking shoes, weather-appropriate clothing, sunscreen, and any personal medications. Specific gear requirements will be outlined for each tour.'
      },
      {
        question: 'Are there age restrictions for tours?',
        answer: 'Age restrictions vary by experience. Some adventures are suitable for all ages, while others may have minimum age requirements for safety reasons. Age restrictions are clearly listed on each tour page.'
      },
      {
        question: 'What if I have dietary restrictions or allergies?',
        answer: 'Most tour operators can accommodate common dietary restrictions with advance notice. Please inform us of any allergies or dietary requirements during booking, and we\'ll coordinate with the tour operator to ensure your needs are met.'
      }
    ]
  }
];

const contactOptions = [
  {
    icon: <MessageCircle className="w-8 h-8" />,
    title: 'Live Chat',
    description: 'Get instant help from our support team',
    availability: 'Available 24/7',
    action: 'Start Chat',
    color: 'text-green-600'
  },
  {
    icon: <Mail className="w-8 h-8" />,
    title: 'Email Support',
    description: 'Send us a detailed message',
    availability: 'Response within 24 hours',
    action: 'Send Email',
    color: 'text-blue-600'
  },
  {
    icon: <Phone className="w-8 h-8" />,
    title: 'Phone Support',
    description: 'Speak directly with our team',
    availability: 'Mon-Fri, 9AM-6PM PST',
    action: 'Call Now',
    color: 'text-amber-600'
  }
];

export const Help: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const categories = ['All Categories', ...faqData.map(item => item.category)];

  const filteredFAQs = faqData.filter(category => {
    if (selectedCategory === 'All Categories') return true;
    return category.category === selectedCategory;
  }).map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            How Can We <span className="text-slate-900">Help You?</span>
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Find answers to common questions or get in touch with our support team
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <Input
              placeholder="Search for help articles, FAQs, or topics..."
              icon={<Search className="w-5 h-5" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-14 text-lg bg-white/95 backdrop-blur-sm"
            />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">500+</div>
              <div className="text-white/80 text-sm">Help Articles</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">24/7</div>
              <div className="text-white/80 text-sm">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">98%</div>
              <div className="text-white/80 text-sm">Issues Resolved</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Popular Help Topics
            </h2>
            <p className="text-xl text-slate-600">
              Quick access to the most commonly searched topics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularTopics.map((topic, index) => (
              <Card key={index} hover className="group">
                <CardContent className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 mb-4 group-hover:scale-110 transition-transform duration-300 ${topic.color}`}>
                    {topic.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {topic.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {topic.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                      {topic.articles} articles
                    </span>
                    <ArrowRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-slate-600">
              Find quick answers to the most common questions
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-amber-500 text-white'
                      : 'bg-white text-slate-700 hover:bg-amber-100 hover:text-amber-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-6">
            {filteredFAQs.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">
                  {category.category}
                </h3>
                <div className="space-y-3">
                  {category.questions.map((faq, faqIndex) => {
                    const faqId = `${categoryIndex}-${faqIndex}`;
                    const isExpanded = expandedFAQ === faqId;
                    
                    return (
                      <Card key={faqIndex} className="overflow-hidden">
                        <button
                          onClick={() => setExpandedFAQ(isExpanded ? null : faqId)}
                          className="w-full p-6 text-left hover:bg-slate-50 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="text-lg font-medium text-slate-900 pr-4">
                              {faq.question}
                            </h4>
                            {isExpanded ? (
                              <ChevronDown className="w-5 h-5 text-slate-500 flex-shrink-0" />
                            ) : (
                              <ChevronRight className="w-5 h-5 text-slate-500 flex-shrink-0" />
                            )}
                          </div>
                        </button>
                        {isExpanded && (
                          <div className="px-6 pb-6">
                            <p className="text-slate-600 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No results found</h3>
              <p className="text-slate-600 mb-6">Try adjusting your search or browse our popular topics above</p>
              <Button variant="gold" onClick={() => {setSearchQuery(''); setSelectedCategory('All Categories');}}>
                Clear Search
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Still Need Help?
            </h2>
            <p className="text-xl text-slate-600">
              Our support team is here to help you with any questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactOptions.map((option, index) => (
              <Card key={index} hover className="text-center">
                <CardContent className="p-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-6 ${option.color}`}>
                    {option.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {option.title}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {option.description}
                  </p>
                  <div className="flex items-center justify-center text-sm text-slate-500 mb-6">
                    <Clock className="w-4 h-4 mr-2" />
                    {option.availability}
                  </div>
                  <Button variant="outline" className="w-full">
                    {option.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Additional Resources
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Explore more ways to get the most out of your TrotPlanet experience
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card hover className="p-6">
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Travel Safety Guide
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Essential safety tips for adventure travel
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-amber-500" />
              </div>
            </Card>
            
            <Card hover className="p-6">
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Partner Guidelines
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Information for tour operators and partners
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-amber-500" />
              </div>
            </Card>
            
            <Card hover className="p-6">
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Community Forum
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Connect with fellow travelers and share experiences
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-amber-500" />
              </div>
            </Card>
            
            <Card hover className="p-6">
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Travel Blog
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Destination guides and travel inspiration
                  </p>
                </div>
                <ExternalLink className="w-5 h-5 text-amber-500" />
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};