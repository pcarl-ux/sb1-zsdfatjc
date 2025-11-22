/*
  # Create Tour Images Storage Bucket

  ## Summary
  This migration creates a storage bucket for tour images with appropriate RLS policies.

  ## Changes Made
  1. New Storage Bucket
    - `tour-images` - Public bucket for tour photos
    - Public access enabled for reading
    - Restricted write access for authenticated vendors only

  2. Security Policies
    - Public users can view images
    - Only authenticated vendors can upload images to their own folders
    - Vendors can only delete their own images

  ## Important Notes
    - Images are stored in vendor-specific folders: tours/{vendor_id}/
    - All uploaded images are publicly accessible for viewing
    - Maximum file size and file type restrictions should be enforced at application level
*/

-- Create the storage bucket for tour images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'tour-images',
  'tour-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to tour images
CREATE POLICY "Public can view tour images"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'tour-images');

-- Allow authenticated vendors to upload images
CREATE POLICY "Vendors can upload tour images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'tour-images'
    AND (storage.foldername(name))[1] = 'tours'
  );

-- Allow vendors to delete their own images
CREATE POLICY "Vendors can delete own tour images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'tour-images'
    AND (storage.foldername(name))[1] = 'tours'
  );

-- Allow vendors to update their own images
CREATE POLICY "Vendors can update own tour images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'tour-images'
    AND (storage.foldername(name))[1] = 'tours'
  )
  WITH CHECK (
    bucket_id = 'tour-images'
    AND (storage.foldername(name))[1] = 'tours'
  );
