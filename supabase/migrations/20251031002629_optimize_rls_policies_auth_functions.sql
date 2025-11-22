/*
  # Optimize RLS Policies - Auth Function Performance

  1. Performance Improvements
    - Replace auth.uid() with (SELECT auth.uid()) in all RLS policies
    - This prevents re-evaluation of auth functions for each row
    - Significantly improves query performance at scale

  2. Tables Affected
    - `customers` - Multiple policies
    - `vendors` - Multiple policies
    - `tours` - Vendor management policy
    - `bookings` - Customer and vendor policies
    - `reviews` - Customer review creation policy
    - `admins` - Admin access policies
    - `refund_requests` - Admin and customer policies

  3. Implementation
    - Drop existing policies
    - Recreate with optimized subquery pattern
    - Maintain same security logic
*/

-- =====================================================
-- CUSTOMERS TABLE - Optimize RLS Policies
-- =====================================================

-- Drop old policies
DROP POLICY IF EXISTS "Customers can read own data" ON public.customers;
DROP POLICY IF EXISTS "Customers can update own data" ON public.customers;
DROP POLICY IF EXISTS "Customers can view own profile" ON public.customers;
DROP POLICY IF EXISTS "Customers can update own profile" ON public.customers;
DROP POLICY IF EXISTS "Customers can insert own profile" ON public.customers;

-- Create optimized policies
CREATE POLICY "Customers can view own profile"
  ON public.customers
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Customers can update own profile"
  ON public.customers
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Customers can insert own profile"
  ON public.customers
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

-- =====================================================
-- VENDORS TABLE - Optimize RLS Policies
-- =====================================================

-- Drop old policies
DROP POLICY IF EXISTS "Vendors can read own data" ON public.vendors;
DROP POLICY IF EXISTS "Vendors can update own data" ON public.vendors;
DROP POLICY IF EXISTS "Vendors can view own profile" ON public.vendors;
DROP POLICY IF EXISTS "Vendors can update own profile" ON public.vendors;
DROP POLICY IF EXISTS "Vendors can insert own profile" ON public.vendors;

-- Create optimized policies
CREATE POLICY "Vendors can view own profile"
  ON public.vendors
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Vendors can update own profile"
  ON public.vendors
  FOR UPDATE
  TO authenticated
  USING (user_id = (SELECT auth.uid()))
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Vendors can insert own profile"
  ON public.vendors
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (SELECT auth.uid()));

-- =====================================================
-- TOURS TABLE - Optimize RLS Policies
-- =====================================================

-- Drop old policy
DROP POLICY IF EXISTS "Vendors can manage own tours" ON public.tours;

-- Create optimized policy
CREATE POLICY "Vendors can manage own tours"
  ON public.tours
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = tours.vendor_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = tours.vendor_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

-- =====================================================
-- BOOKINGS TABLE - Optimize RLS Policies
-- =====================================================

-- Drop old policies
DROP POLICY IF EXISTS "Customers can read own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Vendors can read bookings for their tours" ON public.bookings;
DROP POLICY IF EXISTS "Customers can view own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Customers can create bookings" ON public.bookings;
DROP POLICY IF EXISTS "Vendors can view tour bookings" ON public.bookings;

-- Create optimized policies
CREATE POLICY "Customers can view own bookings"
  ON public.bookings
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = bookings.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Customers can create bookings"
  ON public.bookings
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = bookings.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Vendors can view tour bookings"
  ON public.bookings
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM tours
      JOIN vendors ON vendors.id = tours.vendor_id
      WHERE tours.id = bookings.tour_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

-- =====================================================
-- REVIEWS TABLE - Optimize RLS Policies
-- =====================================================

-- Drop old policy
DROP POLICY IF EXISTS "Customers can create reviews for their bookings" ON public.reviews;

-- Create optimized policy
CREATE POLICY "Customers can create reviews for their bookings"
  ON public.reviews
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = reviews.customer_id
      AND customers.user_id = (SELECT auth.uid())
      AND EXISTS (
        SELECT 1 FROM bookings
        WHERE bookings.customer_id = customers.id
        AND bookings.tour_id = reviews.tour_id
        AND bookings.status = 'completed'
      )
    )
  );

-- =====================================================
-- ADMINS TABLE - Optimize RLS Policies
-- =====================================================

-- Drop old policies
DROP POLICY IF EXISTS "Admins can view all admin records" ON public.admins;
DROP POLICY IF EXISTS "Super admins can manage admin records" ON public.admins;

-- Create optimized policies
CREATE POLICY "Admins can view all admin records"
  ON public.admins
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Super admins can manage admin records"
  ON public.admins
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
      AND admins.role = 'super_admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
      AND admins.role = 'super_admin'
    )
  );

-- =====================================================
-- REFUND_REQUESTS TABLE - Optimize RLS Policies
-- =====================================================

-- Drop old policies
DROP POLICY IF EXISTS "Admins can view all refund requests" ON public.refund_requests;
DROP POLICY IF EXISTS "Customers can view their own refund requests" ON public.refund_requests;
DROP POLICY IF EXISTS "Customers can create refund requests" ON public.refund_requests;
DROP POLICY IF EXISTS "Admins can update refund requests" ON public.refund_requests;

-- Create optimized policies
CREATE POLICY "Admins can view all refund requests"
  ON public.refund_requests
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Customers can view their own refund requests"
  ON public.refund_requests
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM bookings
      JOIN customers ON customers.id = bookings.customer_id
      WHERE bookings.id = refund_requests.booking_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Customers can create refund requests"
  ON public.refund_requests
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM bookings
      JOIN customers ON customers.id = bookings.customer_id
      WHERE bookings.id = refund_requests.booking_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Admins can update refund requests"
  ON public.refund_requests
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  );