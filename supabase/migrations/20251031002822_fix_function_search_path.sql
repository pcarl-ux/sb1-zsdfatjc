/*
  # Fix Function Search Path Mutability

  1. Security Improvements
    - Set immutable search_path for all functions
    - Prevents search_path injection attacks
    - Improves function security and performance

  2. Functions Affected
    - `generate_application_id`
    - `update_updated_at_column`
    - `generate_refund_request_id`
    - `generate_booking_reference`
    - `set_application_id`
    - `set_booking_reference`
    - `set_refund_request_id`
    - `handle_new_vendor`
    - `handle_new_customer`

  3. Implementation
    - Add SECURITY DEFINER where needed
    - Set search_path to 'public' explicitly
    - Maintain existing function logic
*/

-- =====================================================
-- DROP AND RECREATE FUNCTIONS WITH FIXED SEARCH_PATH
-- =====================================================

-- Function: generate_application_id
CREATE OR REPLACE FUNCTION public.generate_application_id()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN 'APP-' || to_char(NOW(), 'YYYYMMDD') || '-' || LPAD(nextval('application_id_seq')::text, 6, '0');
EXCEPTION
  WHEN undefined_table THEN
    CREATE SEQUENCE IF NOT EXISTS application_id_seq;
    RETURN 'APP-' || to_char(NOW(), 'YYYYMMDD') || '-' || LPAD(nextval('application_id_seq')::text, 6, '0');
END;
$$;

-- Function: update_updated_at_column
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Function: generate_refund_request_id
CREATE OR REPLACE FUNCTION public.generate_refund_request_id()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN 'REF-' || to_char(NOW(), 'YYYYMMDD') || '-' || LPAD(nextval('refund_request_id_seq')::text, 6, '0');
EXCEPTION
  WHEN undefined_table THEN
    CREATE SEQUENCE IF NOT EXISTS refund_request_id_seq;
    RETURN 'REF-' || to_char(NOW(), 'YYYYMMDD') || '-' || LPAD(nextval('refund_request_id_seq')::text, 6, '0');
END;
$$;

-- Function: generate_booking_reference
CREATE OR REPLACE FUNCTION public.generate_booking_reference()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN 'BK-' || to_char(NOW(), 'YYYYMMDD') || '-' || LPAD(nextval('booking_reference_seq')::text, 6, '0');
EXCEPTION
  WHEN undefined_table THEN
    CREATE SEQUENCE IF NOT EXISTS booking_reference_seq;
    RETURN 'BK-' || to_char(NOW(), 'YYYYMMDD') || '-' || LPAD(nextval('booking_reference_seq')::text, 6, '0');
END;
$$;

-- Function: set_application_id
CREATE OR REPLACE FUNCTION public.set_application_id()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.application_id IS NULL THEN
    NEW.application_id := generate_application_id();
  END IF;
  RETURN NEW;
END;
$$;

-- Function: set_booking_reference
CREATE OR REPLACE FUNCTION public.set_booking_reference()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.booking_reference IS NULL THEN
    NEW.booking_reference := generate_booking_reference();
  END IF;
  RETURN NEW;
END;
$$;

-- Function: set_refund_request_id
CREATE OR REPLACE FUNCTION public.set_refund_request_id()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.refund_request_id IS NULL THEN
    NEW.refund_request_id := generate_refund_request_id();
  END IF;
  RETURN NEW;
END;
$$;

-- Function: handle_new_vendor
CREATE OR REPLACE FUNCTION public.handle_new_vendor()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.vendors (user_id, email, business_name, status)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'business_name', 'Vendor'),
    'pending'
  )
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

-- Function: handle_new_customer
CREATE OR REPLACE FUNCTION public.handle_new_customer()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.customers (user_id, email, first_name, last_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'last_name', '')
  )
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;