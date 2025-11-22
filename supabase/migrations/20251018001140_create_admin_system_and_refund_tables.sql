/*
  # Admin System and Refund Request Tables

  ## 1. New Tables
    
    ### `admins` Table
    - `id` (uuid, primary key)
    - `user_id` (uuid, references auth.users)
    - `email` (text, unique)
    - `full_name` (text)
    - `role` (text) - 'super_admin', 'admin', 'support'
    - `permissions` (jsonb) - detailed permission settings
    - `active` (boolean) - account active status
    - `created_at` (timestamptz)
    - `updated_at` (timestamptz)

    ### `refund_requests` Table
    - `id` (uuid, primary key)
    - `request_id` (text, unique) - human-readable ID
    - `booking_id` (uuid, references bookings)
    - `customer_id` (uuid, references customers)
    - `reason` (text)
    - `detailed_reason` (text)
    - `refund_amount` (numeric)
    - `currency` (text)
    - `status` (text) - 'pending', 'approved', 'denied', 'processed'
    - `reviewed_by` (uuid, references admins)
    - `reviewed_at` (timestamptz)
    - `admin_notes` (text)
    - `denial_reason` (text)
    - `refund_processed_at` (timestamptz)
    - `created_at` (timestamptz)
    - `updated_at` (timestamptz)

  ## 2. Security
    - Enable RLS on all tables
    - Add policies for admin-only access
    - Add policies for customers to view their own refund requests

  ## 3. Indexes
    - Add indexes for efficient querying on frequently searched columns
*/

-- Create admins table
CREATE TABLE IF NOT EXISTS admins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'support')),
  permissions jsonb DEFAULT '{}'::jsonb,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create refund_requests table
CREATE TABLE IF NOT EXISTS refund_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id text UNIQUE NOT NULL,
  booking_id uuid REFERENCES bookings(id) ON DELETE CASCADE,
  customer_id uuid REFERENCES customers(id) ON DELETE CASCADE,
  reason text NOT NULL,
  detailed_reason text,
  refund_amount numeric(10, 2) NOT NULL,
  currency text DEFAULT 'USD',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'denied', 'processed')),
  reviewed_by uuid REFERENCES admins(id),
  reviewed_at timestamptz,
  admin_notes text,
  denial_reason text,
  refund_processed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_admins_user_id ON admins(user_id);
CREATE INDEX IF NOT EXISTS idx_admins_email ON admins(email);
CREATE INDEX IF NOT EXISTS idx_admins_role ON admins(role);

CREATE INDEX IF NOT EXISTS idx_refund_requests_booking_id ON refund_requests(booking_id);
CREATE INDEX IF NOT EXISTS idx_refund_requests_customer_id ON refund_requests(customer_id);
CREATE INDEX IF NOT EXISTS idx_refund_requests_status ON refund_requests(status);
CREATE INDEX IF NOT EXISTS idx_refund_requests_created_at ON refund_requests(created_at);

CREATE INDEX IF NOT EXISTS idx_bookings_customer_id ON bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_bookings_tour_id ON bookings(tour_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at);

CREATE INDEX IF NOT EXISTS idx_vendors_status ON vendors(status);
CREATE INDEX IF NOT EXISTS idx_vendor_applications_status ON vendor_applications(status);

-- Enable RLS
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE refund_requests ENABLE ROW LEVEL SECURITY;

-- Admin policies - only authenticated admins can access
CREATE POLICY "Admins can view all admin records"
  ON admins FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = auth.uid()
      AND admins.active = true
    )
  );

CREATE POLICY "Super admins can manage admin records"
  ON admins FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = auth.uid()
      AND admins.role = 'super_admin'
      AND admins.active = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = auth.uid()
      AND admins.role = 'super_admin'
      AND admins.active = true
    )
  );

-- Refund request policies
CREATE POLICY "Admins can view all refund requests"
  ON refund_requests FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = auth.uid()
      AND admins.active = true
    )
  );

CREATE POLICY "Customers can view their own refund requests"
  ON refund_requests FOR SELECT
  TO authenticated
  USING (
    customer_id IN (
      SELECT id FROM customers WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Customers can create refund requests"
  ON refund_requests FOR INSERT
  TO authenticated
  WITH CHECK (
    customer_id IN (
      SELECT id FROM customers WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can update refund requests"
  ON refund_requests FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = auth.uid()
      AND admins.active = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admins
      WHERE admins.user_id = auth.uid()
      AND admins.active = true
    )
  );

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_admins_updated_at'
  ) THEN
    CREATE TRIGGER update_admins_updated_at
      BEFORE UPDATE ON admins
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'update_refund_requests_updated_at'
  ) THEN
    CREATE TRIGGER update_refund_requests_updated_at
      BEFORE UPDATE ON refund_requests
      FOR EACH ROW
      EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;

-- Generate request_id function for refund requests
CREATE OR REPLACE FUNCTION generate_refund_request_id()
RETURNS text AS $$
BEGIN
  RETURN 'REF-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::text, 4, '0');
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate request_id
CREATE OR REPLACE FUNCTION set_refund_request_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.request_id IS NULL THEN
    NEW.request_id := generate_refund_request_id();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger WHERE tgname = 'set_refund_request_id_trigger'
  ) THEN
    CREATE TRIGGER set_refund_request_id_trigger
      BEFORE INSERT ON refund_requests
      FOR EACH ROW
      EXECUTE FUNCTION set_refund_request_id();
  END IF;
END $$;