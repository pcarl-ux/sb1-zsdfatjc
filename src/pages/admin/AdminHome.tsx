import React, { useState, useEffect } from 'react';
import { Users, Building2, Calendar, RefreshCcw, TrendingUp, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { supabase } from '../../lib/supabase';

interface DashboardStats {
  totalCustomers: number;
  totalVendors: number;
  totalBookings: number;
  pendingApplications: number;
  pendingRefunds: number;
  totalRevenue: number;
  monthlyGrowth: number;
}

export const AdminHome: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalCustomers: 0,
    totalVendors: 0,
    totalBookings: 0,
    pendingApplications: 0,
    pendingRefunds: 0,
    totalRevenue: 0,
    monthlyGrowth: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [
        customersResult,
        vendorsResult,
        bookingsResult,
        applicationsResult,
        refundsResult
      ] = await Promise.all([
        supabase.from('customers').select('*', { count: 'exact', head: true }).is('deleted', false),
        supabase.from('vendors').select('*', { count: 'exact', head: true }).is('deleted', false),
        supabase.from('bookings').select('*', { count: 'exact', head: true }).is('deleted', false),
        supabase.from('vendor_applications').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('refund_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending')
      ]);

      const { data: bookingsData } = await supabase
        .from('bookings')
        .select('total_amount')
        .is('deleted', false);

      const totalRevenue = (bookingsData || []).reduce((sum, b) => sum + (Number(b.total_amount) || 0), 0);

      const { data: recentBookings } = await supabase
        .from('bookings')
        .select(`
          *,
          customers (first_name, last_name),
          tours (title)
        `)
        .is('deleted', false)
        .order('created_at', { ascending: false })
        .limit(5);

      setStats({
        totalCustomers: customersResult.count || 0,
        totalVendors: vendorsResult.count || 0,
        totalBookings: bookingsResult.count || 0,
        pendingApplications: applicationsResult.count || 0,
        pendingRefunds: refundsResult.count || 0,
        totalRevenue,
        monthlyGrowth: 12.5
      });

      setRecentActivity(recentBookings || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: Users,
      color: 'bg-blue-100 text-blue-600',
      trend: '+8%'
    },
    {
      title: 'Active Vendors',
      value: stats.totalVendors,
      icon: Building2,
      color: 'bg-purple-100 text-purple-600',
      trend: '+5%'
    },
    {
      title: 'Total Bookings',
      value: stats.totalBookings,
      icon: Calendar,
      color: 'bg-green-100 text-green-600',
      trend: '+12%'
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-amber-100 text-amber-600',
      trend: '+15%'
    },
    {
      title: 'Pending Applications',
      value: stats.pendingApplications,
      icon: Building2,
      color: 'bg-orange-100 text-orange-600',
      trend: null
    },
    {
      title: 'Pending Refunds',
      value: stats.pendingRefunds,
      icon: RefreshCcw,
      color: 'bg-red-100 text-red-600',
      trend: null
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-slate-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="text-slate-500 mt-1">Welcome to the TrotPlanet Admin Dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
                    {stat.trend && (
                      <div className="flex items-center mt-2">
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                        <span className="text-sm text-green-600">{stat.trend} from last month</span>
                      </div>
                    )}
                  </div>
                  <div className={`p-3 rounded-full ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-slate-900">Recent Bookings</h3>
          </CardHeader>
          <CardContent>
            {recentActivity.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">No recent activity</p>
            ) : (
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {activity.customers?.first_name} {activity.customers?.last_name}
                      </p>
                      <p className="text-xs text-slate-500">{activity.tours?.title}</p>
                      <p className="text-xs text-slate-400">
                        {new Date(activity.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">
                        ${activity.total_amount}
                      </p>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        activity.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : activity.status === 'pending'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {activity.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <a
                href="/admin/onboarding"
                className="block p-4 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-900">Review Applications</p>
                    <p className="text-sm text-slate-500">{stats.pendingApplications} pending</p>
                  </div>
                  <Building2 className="w-5 h-5 text-amber-600" />
                </div>
              </a>
              <a
                href="/admin/refunds"
                className="block p-4 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-900">Process Refunds</p>
                    <p className="text-sm text-slate-500">{stats.pendingRefunds} pending</p>
                  </div>
                  <RefreshCcw className="w-5 h-5 text-red-600" />
                </div>
              </a>
              <a
                href="/admin/bookings"
                className="block p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-900">View All Bookings</p>
                    <p className="text-sm text-slate-500">{stats.totalBookings} total</p>
                  </div>
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
