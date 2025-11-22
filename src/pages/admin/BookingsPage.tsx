import React, { useState, useEffect } from 'react';
import { Search, Eye, X } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { supabase } from '../../lib/supabase';

interface Booking {
  id: string;
  booking_reference: string;
  customer_id: string;
  tour_id: string;
  travelers: number;
  total_amount: number;
  currency: string;
  status: string;
  payment_status: string;
  created_at: string;
  customers: {
    first_name: string;
    last_name: string;
    email: string;
  };
  tours: {
    title: string;
    destination: string;
    country: string;
    continent: string;
    vendor_id: string;
    vendors: {
      business_name: string;
    };
  };
  tour_slots: {
    start_date: string;
    end_date: string;
  };
}

export const BookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [continentFilter, setContinentFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          customers (
            first_name,
            last_name,
            email
          ),
          tours (
            title,
            destination,
            country,
            continent,
            vendor_id,
            vendors (
              business_name
            )
          ),
          tour_slots (
            start_date,
            end_date
          )
        `)
        .is('deleted', false)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch =
      booking.booking_reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${booking.customers?.first_name} ${booking.customers?.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.tours?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.tours?.vendors?.business_name?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation = !locationFilter || booking.tours?.country === locationFilter;
    const matchesContinent = !continentFilter || booking.tours?.continent === continentFilter;
    const matchesStatus = !statusFilter || booking.status === statusFilter;

    return matchesSearch && matchesLocation && matchesContinent && matchesStatus;
  });

  const countries = Array.from(
    new Set(bookings.map(b => b.tours?.country).filter(Boolean))
  );
  const continents = Array.from(
    new Set(bookings.map(b => b.tours?.continent).filter(Boolean))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Bookings Management</h2>
        <div className="flex items-center space-x-2">
          <Badge variant="default">{bookings.length} Total Bookings</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-slate-900">
              {bookings.filter(b => b.status === 'confirmed').length}
            </p>
            <p className="text-sm text-slate-500">Confirmed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-slate-900">
              {bookings.filter(b => b.status === 'pending').length}
            </p>
            <p className="text-sm text-slate-500">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-slate-900">
              {bookings.filter(b => b.status === 'cancelled').length}
            </p>
            <p className="text-sm text-slate-500">Cancelled</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-slate-900">
              ${bookings.reduce((sum, b) => sum + (Number(b.total_amount) || 0), 0).toLocaleString()}
            </p>
            <p className="text-sm text-slate-500">Total Revenue</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search bookings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={continentFilter}
              onChange={(e) => setContinentFilter(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="">All Continents</option>
              {continents.map(continent => (
                <option key={continent} value={continent}>{continent}</option>
              ))}
            </select>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="">All Locations</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="">All Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-500">Loading bookings...</p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-500">No bookings found</p>
            </div>
          ) : (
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
                      Destination
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Vendor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        {booking.booking_reference}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {booking.customers?.first_name} {booking.customers?.last_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-900 max-w-xs truncate">
                        {booking.tours?.title}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {booking.tours?.destination}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {booking.tours?.vendors?.business_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        ${booking.total_amount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge
                          variant={
                            booking.status === 'confirmed' ? 'success' :
                            booking.status === 'pending' ? 'warning' :
                            booking.status === 'cancelled' ? 'danger' :
                            'default'
                          }
                        >
                          {booking.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {new Date(booking.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedBooking(booking)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Booking Details</h3>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-base font-semibold text-slate-900 mb-4">Booking Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Booking Reference</p>
                    <p className="text-base font-medium text-slate-900">{selectedBooking.booking_reference}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Status</p>
                    <Badge variant={
                      selectedBooking.status === 'confirmed' ? 'success' :
                      selectedBooking.status === 'pending' ? 'warning' :
                      'danger'
                    }>
                      {selectedBooking.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Total Amount</p>
                    <p className="text-base font-medium text-slate-900">
                      ${selectedBooking.total_amount} {selectedBooking.currency}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Payment Status</p>
                    <p className="text-base font-medium text-slate-900">{selectedBooking.payment_status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Number of Travelers</p>
                    <p className="text-base font-medium text-slate-900">{selectedBooking.travelers}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Booking Date</p>
                    <p className="text-base font-medium text-slate-900">
                      {new Date(selectedBooking.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-base font-semibold text-slate-900 mb-4">Customer Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Name</p>
                    <p className="text-base font-medium text-slate-900">
                      {selectedBooking.customers?.first_name} {selectedBooking.customers?.last_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="text-base font-medium text-slate-900">{selectedBooking.customers?.email}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-base font-semibold text-slate-900 mb-4">Tour Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <p className="text-sm text-slate-500">Tour Title</p>
                    <p className="text-base font-medium text-slate-900">{selectedBooking.tours?.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Destination</p>
                    <p className="text-base font-medium text-slate-900">{selectedBooking.tours?.destination}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Country</p>
                    <p className="text-base font-medium text-slate-900">{selectedBooking.tours?.country}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-slate-500">Vendor</p>
                    <p className="text-base font-medium text-slate-900">{selectedBooking.tours?.vendors?.business_name}</p>
                  </div>
                  {selectedBooking.tour_slots && (
                    <>
                      <div>
                        <p className="text-sm text-slate-500">Travel Start Date</p>
                        <p className="text-base font-medium text-slate-900">
                          {new Date(selectedBooking.tour_slots.start_date).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Travel End Date</p>
                        <p className="text-base font-medium text-slate-900">
                          {new Date(selectedBooking.tour_slots.end_date).toLocaleDateString()}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
