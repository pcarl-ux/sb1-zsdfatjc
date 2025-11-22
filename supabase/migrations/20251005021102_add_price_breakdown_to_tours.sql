/*
  # Add Price Breakdown Field to Tours Table

  This migration adds a price breakdown field to store itemized cost components per participant.

  ## Changes Made
    - Add `price_breakdown` jsonb field to tours table
    - Field structure contains: accommodation, meals, transport, activities, guide

  ## Notes
    - This is an optional field to help vendors provide transparent pricing
    - Total of breakdown components should match the base_price
*/

-- Add price breakdown field
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'tours' AND column_name = 'price_breakdown') THEN
    ALTER TABLE tours ADD COLUMN price_breakdown jsonb DEFAULT '{
      "accommodation": "",
      "meals": "",
      "transport": "",
      "activities": "",
      "guide": ""
    }'::jsonb;
  END IF;
END $$;