# TrotPlanet - Netlify Deployment Guide

## Quick Deployment Options

### Option 1: Drag & Drop (Easiest)
1. Download the built files from this project
2. Run `npm run build` to create the `dist` folder
3. Go to [Netlify](https://app.netlify.com)
4. Drag and drop the `dist` folder to deploy instantly

### Option 2: Git Integration (Recommended)
1. Push this code to your GitHub/GitLab repository
2. Connect your repository to Netlify
3. Netlify will automatically build and deploy

### Option 3: Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy from this directory
netlify deploy --prod --dir=dist
```

## Build Configuration

The project includes:
- ✅ `netlify.toml` - Netlify configuration file
- ✅ `_redirects` - SPA routing configuration
- ✅ Optimized build settings
- ✅ Cache headers for performance

## Build Commands
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: 18

## Environment Variables (if needed)
If you plan to add real payment processing or APIs:
```
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
VITE_API_BASE_URL=your_api_base_url
```

## Features Included
- 🎨 Complete TrotPlanet website
- 💳 Booking system with payment options
- 📱 Responsive design
- 🔒 Partner name privacy protection
- 📄 PDF voucher generation
- 🌍 Location-based payment methods

## Post-Deployment Steps
1. Test all booking flows
2. Verify payment form functionality
3. Test PDF voucher downloads
4. Check mobile responsiveness
5. Set up custom domain (optional)

## Support
For deployment issues, check:
- Build logs in Netlify dashboard
- Browser console for any errors
- Network tab for failed requests

Happy deploying! 🚀