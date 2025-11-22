import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Calendar, 
  DollarSign, 
  Users, 
  Star, 
  Plus, 
  Eye, 
  Edit, 
  Trash2,
  MapPin,
  Clock,
  TrendingUp,
  MessageSquare,
  Bell,
  Settings
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

const mockVendor = {
  name: 'Mountain Heritage Tours',
  logo: '🏔️',
  rating: 4.8,
  totalBookings: 156,
  totalRevenue: 18750,
  activeTours: 8,
  pendingBookings: 12,
  completedTours: 144,
  responseRate: 98
};

const mockTours = [
  {
    id: '1',
    title: '3-Day Banaue Rice Terraces Adventure',
    destination: 'Banaue, Philippines',
    price: 120,
    bookings: 45,
    rating: 4.7,
    status: 'active',
    nextDeparture: '2024-02-15',
    image: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: '2',
    title: '2-Day Batad Amphitheater Trek',
    destination: 'Batad, Philippines',
    price: 140,
    bookings: 28,
    rating: 4.6,
    status: 'active',
    nextDeparture: '2024-03-01',
    image: 'https://images.pexels.com/photos/2132029/pexels-photo-2132029.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: '3',
    title: '4-Day Sagada Cave Exploration',
    destination: 'Sagada, Philippines',
    price: 95,
    bookings: 32,
    rating: 4.9,
    status: 'draft',
    nextDeparture: '2024-02-25',
    image: 'https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];

const mockBookings = [
  {
    id: 'BK001',
    tourTitle: '3-Day Banaue Rice Terraces Adventure',
    customerName: 'John Smith',
    date: '2024-02-15',
    travelers: 2,
    amount: 240,
    status: 'confirmed'
  },
  {
    id: 'BK002',
    tourTitle: '2-Day Batad Amphitheater Trek',
    customerName: 'Maria Garcia',
    date: '2024-03-01',
    travelers: 4,
    amount: 560,
    status: 'pending'
  },
  {
    id: 'BK003',
    tourTitle: '3-Day Banaue Rice Terraces Adventure',
    customerName: 'David Chen',
    date: '2024-02-20',
    travelers: 1,
    amount: 120,
    status: 'confirmed'
  }
];

export const VendorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'tours', label: 'My Tours', icon: <MapPin className="w-4 h-4" /> },
    { id: 'bookings', label: 'Bookings', icon: <Calendar className="w-4 h-4" /> },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
    { id: 'messages', label: 'Messages', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="text-3xl">{mockVendor.logo}</div>
              <div>
                <h1 className="text-xl font-semibold text-slate-900">
                  {mockVendor.name}
                </h1>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{mockVendor.rating} rating</span>
                  <span>•</span>
                  <span>{mockVendor.totalBookings} bookings</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="gold"
                size="sm"
                onClick={() => navigate('/vendor/tours/create')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create New Tour
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-amber-100 text-amber-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tab.icon}
                  <span className="ml-3">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-slate-600">Net Revenue</p>
                          <p className="text-2xl font-bold text-slate-900">
                            ${mockVendor.totalRevenue.toLocaleString()}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">After platform fees</p>
                        </div>
                        <div className="p-3 bg-green-100 rounded-full">
                          <DollarSign className="w-6 h-6 text-green-600" />
                        </div>
                      </div>
                      <div className="flex items-center mt-2 text-sm">
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-green-600">+12% from last month</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Platform commission: 12% • Next payout: Jan 15
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-slate-600">Total Bookings</p>
                          <p className="text-2xl font-bold text-slate-900">{mockVendor.totalBookings}</p>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-full">
                          <Calendar className="w-6 h-6 text-blue-600" />
                        </div>
                      </div>
                      <div className="flex items-center mt-2 text-sm">
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-green-600">+8% from last month</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-slate-600">Active Tours</p>
                          <p className="text-2xl font-bold text-slate-900">{mockVendor.activeTours}</p>
                        </div>
                        <div className="p-3 bg-amber-100 rounded-full">
                          <MapPin className="w-6 h-6 text-amber-600" />
                        </div>
                      </div>
                      <div className="flex items-center mt-2 text-sm">
                        <span className="text-slate-500">2 pending approval</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-slate-600">Avg Rating</p>
                          <p className="text-2xl font-bold text-slate-900">{mockVendor.rating}</p>
                        </div>
                        <div className="p-3 bg-purple-100 rounded-full">
                          <Star className="w-6 h-6 text-purple-600" />
                        </div>
                      </div>
                      <div className="flex items-center mt-2 text-sm">
                        <span className="text-slate-500">From 89 reviews</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Bookings */}
                <Card>
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-slate-900">Recent Bookings</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockBookings.slice(0, 3).map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                          <div>
                            <p className="font-medium text-slate-900">{booking.customerName}</p>
                            <p className="text-sm text-slate-600">{booking.tourTitle}</p>
                            <p className="text-sm text-slate-500">{booking.date} • {booking.travelers} travelers</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-slate-900">${booking.amount}</p>
                            <Badge variant={booking.status === 'confirmed' ? 'success' : 'warning'}>
                              {booking.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'tours' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">My Tours</h2>
                  <Button 
                    variant="gold"
                    onClick={() => navigate('/vendor/tours/create')}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Tour
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockTours.map((tour) => (
                    <Card key={tour.id} className="overflow-hidden">
                      <div className="relative h-48">
                        <img
                          src={tour.image}
                          alt={tour.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge variant={tour.status === 'active' ? 'success' : 'default'}>
                            {tour.status}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">
                          {tour.title}
                        </h3>
                        <div className="flex items-center text-sm text-slate-500 mb-2">
                          <MapPin className="w-4 h-4 mr-1" />
                          {tour.destination}
                        </div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-lg font-bold text-slate-900">
                            ${tour.price}
                          </div>
                          <div className="flex items-center text-sm text-slate-500">
                            <Star className="w-4 h-4 mr-1 fill-amber-400 text-amber-400" />
                            {tour.rating} ({tour.bookings} bookings)
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-slate-500">
                            Next: {tour.nextDeparture}
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-slate-900">Bookings</h2>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">All</Button>
                    <Button variant="outline" size="sm">Pending</Button>
                    <Button variant="outline" size="sm">Confirmed</Button>
                    <Button variant="outline" size="sm">Completed</Button>
                  </div>
                </div>

                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-slate-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                              Booking ID
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                              Customer
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                              Tour
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                              Date
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                              Amount
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                          {mockBookings.map((booking) => (
                            <tr key={booking.id}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                {booking.id}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                                {booking.customerName}
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-900 max-w-xs truncate">
                                {booking.tourTitle}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                {booking.date}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                ${booking.amount}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <Badge variant={booking.status === 'confirmed' ? 'success' : 'warning'}>
                                  {booking.status}
                                </Badge>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                <div className="flex space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <MessageSquare className="w-4 h-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">Customer Reviews</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <Card className="text-center p-6">
                    <div className="text-3xl font-bold text-slate-900 mb-2">{mockVendor.rating}</div>
                    <div className="flex justify-center mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <div className="text-sm text-slate-500">Overall Rating</div>
                  </Card>
                  
                  <Card className="text-center p-6">
                    <div className="text-3xl font-bold text-slate-900 mb-2">89</div>
                    <div className="text-sm text-slate-500">Total Reviews</div>
                  </Card>
                  
                  <Card className="text-center p-6">
                    <div className="text-3xl font-bold text-slate-900 mb-2">{mockVendor.responseRate}%</div>
                    <div className="text-sm text-slate-500">Response Rate</div>
                  </Card>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <div className="text-center py-12">
                      <Star className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-900 mb-2">No reviews yet</h3>
                      <p className="text-slate-500">Customer reviews will appear here once you start receiving bookings.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">Messages</h2>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center py-12">
                      <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-900 mb-2">No messages</h3>
                      <p className="text-slate-500">Customer messages and inquiries will appear here.</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold text-slate-900">Business Information</h3>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Business Name
                        </label>
                        <input
                          type="text"
                          value={mockVendor.name}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Contact Email
                        </label>
                        <input
                          type="email"
                          value="info@mountainheritage.com"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value="+63 912 345 6789"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                      <Button variant="gold">Save Changes</Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <h3 className="text-lg font-semibold text-slate-900">Notification Preferences</h3>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-700">New booking notifications</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-700">Review notifications</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-700">Message notifications</span>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-700">Marketing emails</span>
                        <input type="checkbox" className="rounded" />
                      </div>
                      <Button variant="gold">Update Preferences</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};