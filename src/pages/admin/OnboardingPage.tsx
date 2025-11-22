import React, { useState, useEffect } from 'react';
import { Search, Check, X as XIcon, Eye, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { supabase } from '../../lib/supabase';

interface VendorApplication {
  id: string;
  application_id: string;
  business_name: string;
  contact_email: string;
  phone: string;
  address: any;
  business_type: string;
  registration_number: string;
  documents: any;
  status: string;
  created_at: string;
  subscription_plan: string;
}

export const OnboardingPage: React.FC = () => {
  const [applications, setApplications] = useState<VendorApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [continentFilter, setContinentFilter] = useState('');
  const [selectedApplication, setSelectedApplication] = useState<VendorApplication | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from('vendor_applications')
        .select('*')
        .eq('status', 'pending')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApplications(data || []);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (application: VendorApplication) => {
    if (!confirm(`Are you sure you want to approve ${application.business_name}?`)) {
      return;
    }

    try {
      setActionLoading(true);

      const { error: vendorError } = await supabase
        .from('vendors')
        .insert([
          {
            email: application.contact_email,
            business_name: application.business_name,
            contact_person: application.business_name,
            phone: application.phone,
            business_type: application.business_type,
            registration_number: application.registration_number,
            address: application.address,
            bank_account: {},
            subscription_plan: application.subscription_plan,
            status: 'active',
            verified: true
          }
        ]);

      if (vendorError) throw vendorError;

      const { error: updateError } = await supabase
        .from('vendor_applications')
        .update({
          status: 'approved',
          reviewed_at: new Date().toISOString()
        })
        .eq('id', application.id);

      if (updateError) throw updateError;

      await supabase.functions.invoke('send-partner-approval-email', {
        body: {
          email: application.contact_email,
          businessName: application.business_name
        }
      });

      alert('Partner approved successfully! Approval email sent.');
      fetchApplications();
      setSelectedApplication(null);
    } catch (error) {
      console.error('Error approving application:', error);
      alert('Failed to approve application. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeny = async (application: VendorApplication) => {
    const reason = prompt('Please provide a reason for denial:');
    if (!reason) return;

    try {
      setActionLoading(true);

      const { error } = await supabase
        .from('vendor_applications')
        .update({
          status: 'denied',
          reviewed_at: new Date().toISOString(),
          rejection_reason: reason
        })
        .eq('id', application.id);

      if (error) throw error;

      await supabase.functions.invoke('send-partner-denial-email', {
        body: {
          email: application.contact_email,
          businessName: application.business_name,
          reason
        }
      });

      alert('Application denied. Notification email sent.');
      fetchApplications();
      setSelectedApplication(null);
    } catch (error) {
      console.error('Error denying application:', error);
      alert('Failed to deny application. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesSearch =
      app.business_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.contact_email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCountry = !countryFilter || app.address?.country === countryFilter;
    const matchesContinent = !continentFilter || app.address?.continent === continentFilter;

    return matchesSearch && matchesCountry && matchesContinent;
  });

  const countries = Array.from(
    new Set(applications.map(a => a.address?.country).filter(Boolean))
  );
  const continents = Array.from(
    new Set(applications.map(a => a.address?.continent).filter(Boolean))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Onboarding Requests</h2>
        <div className="flex items-center space-x-2">
          <Badge variant="warning">{applications.length} Pending</Badge>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search applications..."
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
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="">All Countries</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-12">
              <p className="text-slate-500">Loading applications...</p>
            </div>
          ) : filteredApplications.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500">No pending applications</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Application ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Business Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Contact Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Submitted At
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {filteredApplications.map((app) => (
                    <tr key={app.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        {app.application_id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                        {app.business_name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {app.contact_email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {app.address?.country || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {new Date(app.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedApplication(app)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleApprove(app)}
                            disabled={actionLoading}
                            className="text-green-600 hover:text-green-700"
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeny(app)}
                            disabled={actionLoading}
                            className="text-red-600 hover:text-red-700"
                          >
                            <XIcon className="w-4 h-4" />
                          </Button>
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

      {/* Application Details Modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Application Details</h3>
              <button
                onClick={() => setSelectedApplication(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <XIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500">Application ID</p>
                  <p className="text-base font-medium text-slate-900">{selectedApplication.application_id}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Business Name</p>
                  <p className="text-base font-medium text-slate-900">{selectedApplication.business_name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Contact Email</p>
                  <p className="text-base font-medium text-slate-900">{selectedApplication.contact_email}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="text-base font-medium text-slate-900">{selectedApplication.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Business Type</p>
                  <p className="text-base font-medium text-slate-900">{selectedApplication.business_type}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Registration Number</p>
                  <p className="text-base font-medium text-slate-900">{selectedApplication.registration_number || 'N/A'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-slate-500">Address</p>
                  <p className="text-base font-medium text-slate-900">
                    {selectedApplication.address?.street}, {selectedApplication.address?.city}, {selectedApplication.address?.country}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Subscription Plan</p>
                  <p className="text-base font-medium text-slate-900">{selectedApplication.subscription_plan}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Submitted</p>
                  <p className="text-base font-medium text-slate-900">
                    {new Date(selectedApplication.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-200">
                <Button
                  variant="outline"
                  onClick={() => handleDeny(selectedApplication)}
                  disabled={actionLoading}
                >
                  <XIcon className="w-4 h-4 mr-2" />
                  Deny
                </Button>
                <Button
                  variant="gold"
                  onClick={() => handleApprove(selectedApplication)}
                  disabled={actionLoading}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Approve
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
