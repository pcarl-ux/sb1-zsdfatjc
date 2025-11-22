/*
  # Fix Security Issues - Part 1: Add Missing Indexes on Foreign Keys

  1. Performance Improvements
    - Add indexes on all foreign key columns that are missing covering indexes
    - This improves query performance for JOIN operations and foreign key lookups

  2. Tables Affected
    - `bookings` - Add index on tour_slot_id
    - `customer_wishlists` - Add index on tour_id
    - `faq_items` - Add index on category_id
    - `payments` - Add indexes on booking_id and vendor_application_id
    - `refund_requests` - Add index on reviewed_by
    - `reviews` - Add indexes on customer_id, tour_id, and vendor_id
    - `shopping_carts` - Add indexes on customer_id, tour_id, and tour_slot_id
    - `support_conversations` - Add indexes on customer_id and vendor_id
    - `support_messages` - Add index on conversation_id
    - `tours` - Add index on vendor_id
    - `vendor_applications` - Add indexes on reviewed_by and vendor_id
    - `waitlists` - Add index on tour_slot_id

  3. Important Notes
    - All indexes use IF NOT EXISTS to prevent errors on re-run
    - Indexes are named consistently following the pattern idx_{table}_{column}
*/

-- Add index for bookings.tour_slot_id
CREATE INDEX IF NOT EXISTS idx_bookings_tour_slot_id ON public.bookings(tour_slot_id);

-- Add index for customer_wishlists.tour_id
CREATE INDEX IF NOT EXISTS idx_customer_wishlists_tour_id ON public.customer_wishlists(tour_id);

-- Add index for faq_items.category_id
CREATE INDEX IF NOT EXISTS idx_faq_items_category_id ON public.faq_items(category_id);

-- Add index for payments.booking_id
CREATE INDEX IF NOT EXISTS idx_payments_booking_id ON public.payments(booking_id);

-- Add index for payments.vendor_application_id
CREATE INDEX IF NOT EXISTS idx_payments_vendor_application_id ON public.payments(vendor_application_id);

-- Add index for refund_requests.reviewed_by
CREATE INDEX IF NOT EXISTS idx_refund_requests_reviewed_by ON public.refund_requests(reviewed_by);

-- Add index for reviews.customer_id
CREATE INDEX IF NOT EXISTS idx_reviews_customer_id ON public.reviews(customer_id);

-- Add index for reviews.tour_id
CREATE INDEX IF NOT EXISTS idx_reviews_tour_id ON public.reviews(tour_id);

-- Add index for reviews.vendor_id
CREATE INDEX IF NOT EXISTS idx_reviews_vendor_id ON public.reviews(vendor_id);

-- Add index for shopping_carts.customer_id
CREATE INDEX IF NOT EXISTS idx_shopping_carts_customer_id ON public.shopping_carts(customer_id);

-- Add index for shopping_carts.tour_id
CREATE INDEX IF NOT EXISTS idx_shopping_carts_tour_id ON public.shopping_carts(tour_id);

-- Add index for shopping_carts.tour_slot_id
CREATE INDEX IF NOT EXISTS idx_shopping_carts_tour_slot_id ON public.shopping_carts(tour_slot_id);

-- Add index for support_conversations.customer_id
CREATE INDEX IF NOT EXISTS idx_support_conversations_customer_id ON public.support_conversations(customer_id);

-- Add index for support_conversations.vendor_id
CREATE INDEX IF NOT EXISTS idx_support_conversations_vendor_id ON public.support_conversations(vendor_id);

-- Add index for support_messages.conversation_id
CREATE INDEX IF NOT EXISTS idx_support_messages_conversation_id ON public.support_messages(conversation_id);

-- Add index for tours.vendor_id
CREATE INDEX IF NOT EXISTS idx_tours_vendor_id ON public.tours(vendor_id);

-- Add index for vendor_applications.reviewed_by
CREATE INDEX IF NOT EXISTS idx_vendor_applications_reviewed_by ON public.vendor_applications(reviewed_by);

-- Add index for vendor_applications.vendor_id
CREATE INDEX IF NOT EXISTS idx_vendor_applications_vendor_id ON public.vendor_applications(vendor_id);

-- Add index for waitlists.tour_slot_id
CREATE INDEX IF NOT EXISTS idx_waitlists_tour_slot_id ON public.waitlists(tour_slot_id);