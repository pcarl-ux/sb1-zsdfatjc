import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Home } from './pages/Home';
import { Destinations } from './pages/Destinations';
import { Experience } from './pages/Experience';
import { About } from './pages/About';
import { Help } from './pages/Help';
import { SignUp } from './pages/SignUp';
import { EmailVerification } from './pages/EmailVerification';
import { SignIn } from './pages/SignIn';
import { AuthCallback } from './pages/AuthCallback';
import { PartnerLogin } from './pages/PartnerLogin';
import { PartnerOnboarding } from './pages/PartnerOnboarding';
import { PartnerOnboardingSuccess } from './pages/PartnerOnboardingSuccess';
import { VendorDashboard } from './pages/VendorDashboard';
import { TourCMS } from './pages/TourCMS';
import { TourDetails } from './pages/TourDetails';
import { BookingCheckout } from './pages/BookingCheckout';
import { BookingVoucher } from './pages/BookingVoucher';
import { PublicLayout } from './components/layout/PublicLayout';

const AdminLayout = lazy(() => import('./components/admin/AdminLayout').then(m => ({ default: m.AdminLayout })));
const AdminHome = lazy(() => import('./pages/admin/AdminHome').then(m => ({ default: m.AdminHome })));
const CustomersPage = lazy(() => import('./pages/admin/CustomersPage').then(m => ({ default: m.CustomersPage })));
const PartnersPage = lazy(() => import('./pages/admin/PartnersPage').then(m => ({ default: m.PartnersPage })));
const OnboardingPage = lazy(() => import('./pages/admin/OnboardingPage').then(m => ({ default: m.OnboardingPage })));
const BookingsPage = lazy(() => import('./pages/admin/BookingsPage').then(m => ({ default: m.BookingsPage })));
const RefundsPage = lazy(() => import('./pages/admin/RefundsPage').then(m => ({ default: m.RefundsPage })));

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Admin Routes - Lazy Loaded */}
          <Route path="/admin" element={
            <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
              <AdminLayout />
            </Suspense>
          }>
            <Route index element={
              <Suspense fallback={<div>Loading...</div>}>
                <AdminHome />
              </Suspense>
            } />
            <Route path="customers" element={
              <Suspense fallback={<div>Loading...</div>}>
                <CustomersPage />
              </Suspense>
            } />
            <Route path="partners" element={
              <Suspense fallback={<div>Loading...</div>}>
                <PartnersPage />
              </Suspense>
            } />
            <Route path="onboarding" element={
              <Suspense fallback={<div>Loading...</div>}>
                <OnboardingPage />
              </Suspense>
            } />
            <Route path="bookings" element={
              <Suspense fallback={<div>Loading...</div>}>
                <BookingsPage />
              </Suspense>
            } />
            <Route path="refunds" element={
              <Suspense fallback={<div>Loading...</div>}>
                <RefundsPage />
              </Suspense>
            } />
          </Route>

          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/about" element={<About />} />
            <Route path="/help" element={<Help />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/verify-email" element={<EmailVerification />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/partner-login" element={<PartnerLogin />} />
            <Route path="/partner-onboarding" element={<PartnerOnboarding />} />
            <Route path="/partner-onboarding-success" element={<PartnerOnboardingSuccess />} />
            <Route path="/vendor" element={<VendorDashboard />} />
            <Route path="/vendor/tours/create" element={<TourCMS />} />
            <Route path="/tour/:id" element={<TourDetails />} />
            <Route path="/booking/:id" element={<BookingCheckout />} />
            <Route path="/booking-voucher" element={<BookingVoucher />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;