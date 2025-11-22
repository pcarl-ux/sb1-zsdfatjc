import React, { useState, useEffect } from 'react';
import { Search, Check, X as XIcon, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { supabase } from '../../lib/supabase';

interface RefundRequest {
  id: string;
  request_id: string;
  booking_id: string;
  customer_id: string;
  reason: string;
  detailed_reason: string;
  refund_amount: number;
  currency: string;
  status: string;
  created_at: string;
  bookings: {
    booking_reference: string;
    tours: {
      title: string;
      destination: string;
      vendors: {
        business_name: string;
        email: string;
      };
    };
  };
  customers: {
    first_name: string;
    last_name: string;
    email: string;
  };
}

export const RefundsPage: React.FC = () => {
  const [refundRequests, setRefundRequests] = useState<RefundRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedRefund, setSelectedRefund] = useState<RefundRequest | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchRefundRequests();
  }, []);

  const fetchRefundRequests = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from('refund_requests')
        .select(`
          *,
          bookings (
            booking_reference,
            tours (
              title,
              destination,
              vendors (
                business_name,
                email
              )
            )
          ),
          customers (
            first_name,
            last_name,
            email
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRefundRequests(data || []);
    } catch (error) {
      console.error('Error fetching refund requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (refund: RefundRequest) => {
    const adminNotes = prompt('Add admin notes (optional):');

    try {
      setActionLoading(true);

      const { error } = await supabase
        .from('refund_requests')
        .update({
          status: 'approved',
          reviewed_at: new Date().toISOString(),
          admin_notes: adminNotes || null,
          refund_processed_at: new Date().toISOString()
        })
        .eq('id', refund.id);

      if (error) throw error;

      await supabase.functions.invoke('send-refund-approval-email', {
        body: {
          customerEmail: refund.customers.email,
          vendorEmail: refund.bookings.tours.vendors.email,
          refundId: refund.request_id,
          amount: refund.refund_amount,
          bookingRef: refund.bookings.booking_reference
        }
      });

      alert('Refund approved successfully! Notification emails sent.');
      fetchRefundRequests();
      setSelectedRefund(null);
    } catch (error) {
      console.error('Error approving refund:', error);
      alert('Failed to approve refund. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeny = async (refund: RefundRequest) => {
    const denialReason = prompt('Please provide a reason for denial:');
    if (!denialReason) return;

    try {
      setActionLoading(true);

      const { error } = await supabase
        .from('refund_requests')
        .update({
          status: 'denied',
          reviewed_at: new Date().toISOString(),
          denial_reason: denialReason
        })
        .eq('id', refund.id);

      if (error) throw error;

      await supabase.functions.invoke('send-refund-denial-email', {
        body: {
          customerEmail: refund.customers.email,
          refundId: refund.request_id,
          reason: denialReason,
          bookingRef: refund.bookings.booking_reference
        }
      });

      alert('Refund denied. Notification email sent.');
      fetchRefundRequests();
      setSelectedRefund(null);
    } catch (error) {
      console.error('Error denying refund:', error);
      alert('Failed to deny refund. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const filteredRefunds = refundRequests.filter(refund => {
    const matchesSearch =
      refund.request_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      refund.bookings.booking_reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${refund.customers.first_name} ${refund.customers.last_name}`.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = !statusFilter || refund.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = refundRequests.filter(r => r.status === 'pending').length;
  const approvedCount = refundRequests.filter(r => r.status === 'approved' || r.status === 'processed').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Refund Requests</h2>
        <div className="flex items-center space-x-2">
          <Badge variant="warning">{pendingCount} Pending</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-slate-900">{pendingCount}</p>
            <p className="text-sm text-slate-500">Pending Review</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-slate-900">{approvedCount}</p>
            <p className="text-sm text-slate-500">Approved/Processed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-2xl font-bold text-slate-900">
              {refundRequests.filter(r => r.status === 'denied').length}
            </p>
            <p className="text-sm text-slate-500">Denied</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search by request ID, booking ref, or customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="denied">Denied</option>
              <option value="processed">Processed</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-500">Loading refund requests...</p>
            </div>
          ) : filteredRefunds.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-500">No refund requests found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Request ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Booking Ref
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Reason
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Date Requested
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
                  {filteredRefunds.map((refund) => (
                    <tr key={refund.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        {refund.request_id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {refund.bookings.booking_reference}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {refund.customers.first_name} {refund.customers.last_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 max-w-xs truncate">
                        {refund.reason}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        ${refund.refund_amount} {refund.currency}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {new Date(refund.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge
                          variant={
                            refund.status === 'approved' || refund.status === 'processed' ? 'success' :
                            refund.status === 'pending' ? 'warning' :
                            'danger'
                          }
                        >
                          {refund.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedRefund(refund)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {refund.status === 'pending' && (
                            <>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleApprove(refund)}
                                disabled={actionLoading}
                                className="text-green-600 hover:text-green-700"
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeny(refund)}
                                disabled={actionLoading}
                                className="text-red-600 hover:text-red-700"
                              >
                                <XIcon className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Refund Details Modal */}
      {selectedRefund && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Refund Request Details</h3>
              <button
                onClick={() => setSelectedRefund(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-base font-semibold text-slate-900 mb-4">Request Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Request ID</p>
                    <p className="text-base font-medium text-slate-900">{selectedRefund.request_id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Status</p>
                    <Badge variant={
                      selectedRefund.status === 'approved' || selectedRefund.status === 'processed' ? 'success' :
                      selectedRefund.status === 'pending' ? 'warning' :
                      'danger'
                    }>
                      {selectedRefund.status}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Refund Amount</p>
                    <p className="text-base font-medium text-slate-900">
                      ${selectedRefund.refund_amount} {selectedRefund.currency}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Date Requested</p>
                    <p className="text-base font-medium text-slate-900">
                      {new Date(selectedRefund.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-slate-500">Reason</p>
                    <p className="text-base font-medium text-slate-900">{selectedRefund.reason}</p>
                  </div>
                  {selectedRefund.detailed_reason && (
                    <div className="col-span-2">
                      <p className="text-sm text-slate-500">Detailed Reason</p>
                      <p className="text-base text-slate-900">{selectedRefund.detailed_reason}</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-base font-semibold text-slate-900 mb-4">Customer Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Name</p>
                    <p className="text-base font-medium text-slate-900">
                      {selectedRefund.customers.first_name} {selectedRefund.customers.last_name}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="text-base font-medium text-slate-900">{selectedRefund.customers.email}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-base font-semibold text-slate-900 mb-4">Booking Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Booking Reference</p>
                    <p className="text-base font-medium text-slate-900">{selectedRefund.bookings.booking_reference}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-slate-500">Tour</p>
                    <p className="text-base font-medium text-slate-900">{selectedRefund.bookings.tours.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Destination</p>
                    <p className="text-base font-medium text-slate-900">{selectedRefund.bookings.tours.destination}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Vendor</p>
                    <p className="text-base font-medium text-slate-900">
                      {selectedRefund.bookings.tours.vendors.business_name}
                    </p>
                  </div>
                </div>
              </div>

              {selectedRefund.status === 'pending' && (
                <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-200">
                  <Button
                    variant="outline"
                    onClick={() => handleDeny(selectedRefund)}
                    disabled={actionLoading}
                  >
                    <XIcon className="w-4 h-4 mr-2" />
                    Deny Refund
                  </Button>
                  <Button
                    variant="gold"
                    onClick={() => handleApprove(selectedRefund)}
                    disabled={actionLoading}
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Approve Refund
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
