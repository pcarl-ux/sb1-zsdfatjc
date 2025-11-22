# TrotPlanet - Netlify Deployment Guide

## 🚀 Quick Deployment Options

### Option 1: Drag & Drop (Easiest)
1. The build files are ready in the `dist` folder
2. Go to [Netlify](https://app.netlify.com)
3. Drag and drop the `dist` folder to deploy instantly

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

## ⚙️ Build Configuration

The project includes:
- ✅ `netlify.toml` - Netlify configuration file
- ✅ `_redirects` - SPA routing configuration
- ✅ Optimized build settings
- ✅ Cache headers for performance

## 📋 Build Commands
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: 18

## 🌟 Features Included
- 🎨 Complete TrotPlanet website with your logo
- 💳 Booking system with payment options
- 📱 Responsive design
- 🤖 AI chatbot (TrotBot)
- 🔒 Partner dashboard
- 📄 PDF voucher generation
- 🌍 Location-based payment methods

## 📁 Project Structure
```
trotplanet/
├── dist/                 # Built files (ready for deployment)
├── src/                  # Source code
├── public/               # Static assets
├── netlify.toml         # Netlify configuration
├── _redirects           # SPA routing
└── package.json         # Dependencies
```

## 🔧 Environment Variables (Optional)
If you plan to add real APIs later:
```
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key
VITE_PAYPAL_CLIENT_ID=your_paypal_client_id
VITE_API_BASE_URL=your_api_base_url
```

## ✅ Post-Deployment Checklist
1. Test all booking flows
2. Verify payment form functionality
3. Test PDF voucher downloads
4. Check mobile responsiveness
5. Test chatbot functionality
6. Set up custom domain (optional)

## 🆘 Troubleshooting
- **Build fails**: Check Node.js version (should be 18+)
- **Routes not working**: Ensure `_redirects` file is in place
- **Assets not loading**: Check file paths and cache headers

Happy deploying! 🎉