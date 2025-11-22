# 🚀 TrotPlanet Deployment Instructions

## Current Status
✅ Build completed successfully
✅ _redirects file configured for SPA routing
✅ All assets bundled in dist/ folder

## 🔴 CRITICAL: Environment Variables Required

Your site **WILL NOT WORK** without these environment variables configured in Netlify:

### Required Environment Variables:
```
VITE_SUPABASE_URL=https://dducxbevtfygevnfrdbz.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkdWN4YmV2dGZ5Z2V2bmZyZGJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0NTk1MjMsImV4cCI6MjA3MzAzNTUyM30.3B3EyM02w2TdU9OE3UPWSGcYLGvjRmNUwV1cfillM0U
```

## 📋 Step-by-Step Deployment

### Option 1: Via Netlify Dashboard (Recommended)

1. **Login to Netlify**
   - Go to https://app.netlify.com
   - Sign in with your account

2. **Navigate to Your Site**
   - Find your site "trotplanet.com" in the dashboard
   - Click on it to open site settings

3. **Configure Environment Variables** (CRITICAL STEP)
   - Go to: Site settings → Build & deploy → Environment
   - Click "Add variable" or "Edit variables"
   - Add both variables:
     - `VITE_SUPABASE_URL` = `https://dducxbevtfygevnfrdbz.supabase.co`
     - `VITE_SUPABASE_ANON_KEY` = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkdWN4YmV2dGZ5Z2V2bmZyZGJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0NTk1MjMsImV4cCI6MjA3MzAzNTUyM30.3B3EyM02w2TdU9OE3UPWSGcYLGvjRmNUwV1cfillM0U`
   - Save changes

4. **Deploy the Site**

   **Option A: Manual Drag & Drop**
   - Go to Deploys tab
   - Drag and drop the entire `dist` folder
   - Wait for deployment to complete

   **Option B: Git-based Deployment**
   - Push your code to GitHub/GitLab
   - In Netlify: Site settings → Build & deploy → Configure
   - Connect your repository
   - Netlify will automatically build and deploy

5. **Verify Deployment**
   - Wait for deployment to finish (usually 1-2 minutes)
   - Visit https://trotplanet.com
   - Check that the site loads properly

### Option 2: Using Netlify CLI

```bash
# Install Netlify CLI if you haven't
npm install -g netlify-cli

# Login to Netlify
netlify login

# Link to your existing site
netlify link

# Set environment variables
netlify env:set VITE_SUPABASE_URL "https://dducxbevtfygevnfrdbz.supabase.co"
netlify env:set VITE_SUPABASE_ANON_KEY "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkdWN4YmV2dGZ5Z2V2bmZyZGJ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0NTk1MjMsImV4cCI6MjA3MzAzNTUyM30.3B3EyM02w2TdU9OE3UPWSGcYLGvjRmNUwV1cfillM0U"

# Deploy to production
netlify deploy --prod --dir=dist
```

## 🔍 Troubleshooting

### Site Not Loading?
1. **Check Environment Variables**: Make sure both Supabase variables are set in Netlify
2. **Check Build Logs**: Go to Deploys tab and check for errors
3. **Clear Cache**: In Netlify, go to Deploys → Trigger deploy → Clear cache and deploy site

### Domain Not Working?
1. **DNS Configuration**: Ensure trotplanet.com DNS is pointing to Netlify
   - Go to your domain registrar
   - Add these records:
     - Type: A, Name: @, Value: 75.2.60.5
     - Type: CNAME, Name: www, Value: your-site-name.netlify.app
2. **SSL Certificate**: Netlify will auto-generate SSL (takes 5-10 minutes)

### Routing Issues?
- Ensure `_redirects` file is in the dist folder (already configured)
- Check that netlify.toml has the correct redirect rules

## 📞 Need Help?

If the site still doesn't work after following these steps:
1. Check the Netlify deploy logs for specific errors
2. Verify all environment variables are correctly set
3. Ensure DNS is properly configured for trotplanet.com
4. Try a hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

## ✅ Post-Deployment Verification

After deployment, test these features:
- [ ] Homepage loads correctly
- [ ] Navigation works (Destinations, Experience, About, Help)
- [ ] Authentication pages are accessible (Sign In, Sign Up)
- [ ] Partner onboarding flow works
- [ ] Tour detail pages display
- [ ] Admin dashboard is accessible
- [ ] All images and assets load properly

---

**Important**: The build is complete and ready in the `dist` folder. The main issue is likely that environment variables are not configured in Netlify, which will cause Supabase connections to fail.
