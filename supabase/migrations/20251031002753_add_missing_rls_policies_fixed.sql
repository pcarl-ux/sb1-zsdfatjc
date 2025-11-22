/*
  # Add Missing RLS Policies (Fixed)

  1. Security Improvements
    - Add policies for all tables that have RLS enabled but no policies
    - Follow principle of least privilege
    - Restrict access based on user roles and ownership

  2. Tables Affected
    - `audit_logs` - Admin-only access
    - `customer_wishlists` - Customer ownership
    - `faq_categories` - Public read, admin write
    - `faq_items` - Public read, admin write
    - `notifications` - Recipient-based access
    - `payments` - Restricted to booking owners and admins
    - `shopping_carts` - Customer ownership
    - `support_conversations` - Customer/vendor ownership
    - `support_messages` - Conversation participants
    - `tour_slots` - Public read, vendor write
    - `vendor_applications` - Vendor ownership, admin review
    - `waitlists` - Customer ownership

  3. Important Notes
    - All policies use optimized (SELECT auth.uid()) pattern
    - Policies are restrictive by default
    - Public access only where explicitly needed
*/

-- =====================================================
-- AUDIT_LOGS - Admin Only
-- =====================================================

CREATE POLICY "Admins can view audit logs"
  ON public.audit_logs
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Admins can insert audit logs"
  ON public.audit_logs
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  );

-- =====================================================
-- CUSTOMER_WISHLISTS - Customer Ownership
-- =====================================================

CREATE POLICY "Customers can view own wishlists"
  ON public.customer_wishlists
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = customer_wishlists.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Customers can manage own wishlists"
  ON public.customer_wishlists
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = customer_wishlists.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = customer_wishlists.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

-- =====================================================
-- FAQ_CATEGORIES - Public Read, Admin Write
-- =====================================================

CREATE POLICY "Anyone can view FAQ categories"
  ON public.faq_categories
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage FAQ categories"
  ON public.faq_categories
  FOR ALL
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

-- =====================================================
-- FAQ_ITEMS - Public Read, Admin Write
-- =====================================================

CREATE POLICY "Anyone can view FAQ items"
  ON public.faq_items
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can manage FAQ items"
  ON public.faq_items
  FOR ALL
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

-- =====================================================
-- NOTIFICATIONS - Recipient-based Access
-- =====================================================

CREATE POLICY "Customers can view own notifications"
  ON public.notifications
  FOR SELECT
  TO authenticated
  USING (
    recipient_type = 'customer'
    AND EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = notifications.recipient_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Vendors can view own notifications"
  ON public.notifications
  FOR SELECT
  TO authenticated
  USING (
    recipient_type = 'vendor'
    AND EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = notifications.recipient_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Admins can view own notifications"
  ON public.notifications
  FOR SELECT
  TO authenticated
  USING (
    recipient_type = 'admin'
    AND EXISTS (
      SELECT 1 FROM admins
      WHERE admins.id = notifications.recipient_id
      AND admins.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Users can update own notifications"
  ON public.notifications
  FOR UPDATE
  TO authenticated
  USING (
    (recipient_type = 'customer' AND EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = notifications.recipient_id
      AND customers.user_id = (SELECT auth.uid())
    ))
    OR
    (recipient_type = 'vendor' AND EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = notifications.recipient_id
      AND vendors.user_id = (SELECT auth.uid())
    ))
    OR
    (recipient_type = 'admin' AND EXISTS (
      SELECT 1 FROM admins
      WHERE admins.id = notifications.recipient_id
      AND admins.user_id = (SELECT auth.uid())
    ))
  )
  WITH CHECK (
    (recipient_type = 'customer' AND EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = notifications.recipient_id
      AND customers.user_id = (SELECT auth.uid())
    ))
    OR
    (recipient_type = 'vendor' AND EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = notifications.recipient_id
      AND vendors.user_id = (SELECT auth.uid())
    ))
    OR
    (recipient_type = 'admin' AND EXISTS (
      SELECT 1 FROM admins
      WHERE admins.id = notifications.recipient_id
      AND admins.user_id = (SELECT auth.uid())
    ))
  );

CREATE POLICY "System can create notifications"
  ON public.notifications
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- =====================================================
-- PAYMENTS - Booking Owners and Admins
-- =====================================================

CREATE POLICY "Customers can view own payments"
  ON public.payments
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM bookings
      JOIN customers ON customers.id = bookings.customer_id
      WHERE bookings.id = payments.booking_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Vendors can view tour payments"
  ON public.payments
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM bookings
      JOIN tours ON tours.id = bookings.tour_id
      JOIN vendors ON vendors.id = tours.vendor_id
      WHERE bookings.id = payments.booking_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Admins can view all payments"
  ON public.payments
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "System can create payments"
  ON public.payments
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- =====================================================
-- SHOPPING_CARTS - Customer Ownership
-- =====================================================

CREATE POLICY "Customers can view own cart"
  ON public.shopping_carts
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = shopping_carts.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Customers can manage own cart"
  ON public.shopping_carts
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = shopping_carts.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = shopping_carts.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

-- =====================================================
-- SUPPORT_CONVERSATIONS - Customer/Vendor Ownership
-- =====================================================

CREATE POLICY "Customers can view own conversations"
  ON public.support_conversations
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = support_conversations.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Vendors can view own conversations"
  ON public.support_conversations
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = support_conversations.vendor_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Admins can view all conversations"
  ON public.support_conversations
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Users can create conversations"
  ON public.support_conversations
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = support_conversations.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
    OR
    EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = support_conversations.vendor_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

-- =====================================================
-- SUPPORT_MESSAGES - Conversation Participants
-- =====================================================

CREATE POLICY "Conversation participants can view messages"
  ON public.support_messages
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM support_conversations sc
      LEFT JOIN customers c ON c.id = sc.customer_id
      LEFT JOIN vendors v ON v.id = sc.vendor_id
      WHERE sc.id = support_messages.conversation_id
      AND (
        c.user_id = (SELECT auth.uid())
        OR v.user_id = (SELECT auth.uid())
        OR EXISTS (
          SELECT 1 FROM admins
          WHERE admins.user_id = (SELECT auth.uid())
        )
      )
    )
  );

CREATE POLICY "Conversation participants can create messages"
  ON public.support_messages
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM support_conversations sc
      LEFT JOIN customers c ON c.id = sc.customer_id
      LEFT JOIN vendors v ON v.id = sc.vendor_id
      WHERE sc.id = support_messages.conversation_id
      AND (
        c.user_id = (SELECT auth.uid())
        OR v.user_id = (SELECT auth.uid())
        OR EXISTS (
          SELECT 1 FROM admins
          WHERE admins.user_id = (SELECT auth.uid())
        )
      )
    )
  );

-- =====================================================
-- TOUR_SLOTS - Public Read, Vendor Write
-- =====================================================

CREATE POLICY "Anyone can view tour slots"
  ON public.tour_slots
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Vendors can manage own tour slots"
  ON public.tour_slots
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM tours
      JOIN vendors ON vendors.id = tours.vendor_id
      WHERE tours.id = tour_slots.tour_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM tours
      JOIN vendors ON vendors.id = tours.vendor_id
      WHERE tours.id = tour_slots.tour_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

-- =====================================================
-- VENDOR_APPLICATIONS - Vendor Ownership, Admin Review
-- =====================================================

CREATE POLICY "Vendors can view own applications"
  ON public.vendor_applications
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = vendor_applications.vendor_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Vendors can create applications"
  ON public.vendor_applications
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM vendors
      WHERE vendors.id = vendor_applications.vendor_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Admins can view all applications"
  ON public.vendor_applications
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Admins can update applications"
  ON public.vendor_applications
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

-- =====================================================
-- WAITLISTS - Customer Ownership
-- =====================================================

CREATE POLICY "Customers can view own waitlist entries"
  ON public.waitlists
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = waitlists.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Customers can manage own waitlist entries"
  ON public.waitlists
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = waitlists.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM customers
      WHERE customers.id = waitlists.customer_id
      AND customers.user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Vendors can view waitlists for their tours"
  ON public.waitlists
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM tour_slots
      JOIN tours ON tours.id = tour_slots.tour_id
      JOIN vendors ON vendors.id = tours.vendor_id
      WHERE tour_slots.id = waitlists.tour_slot_id
      AND vendors.user_id = (SELECT auth.uid())
    )
  );