# Deployment Guide

## Quick Setup for EmailJS

1. **Sign up for EmailJS** (Free tier available)
   - Go to https://www.emailjs.com/
   - Create a free account

2. **Set up Email Service**
   - Go to "Email Services" in dashboard
   - Add a service (Gmail, Outlook, etc.)
   - Note your **Service ID**

3. **Create Email Template**
   - Go to "Email Templates"
   - Create a new template
   - Use these variables in your template:
     - `{{from_name}}` - Patient's name
     - `{{from_email}}` - Patient's email
     - `{{phone}}` - Patient's phone
     - `{{message}}` - Patient's message
   - Note your **Template ID**

4. **Get Public Key**
   - Go to "Account" → "General"
   - Copy your **Public Key**

5. **Add Environment Variables**
   
   For **local development**, create a `.env.local` file:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

   For **Vercel deployment**:
   - Go to your project settings
   - Add these as environment variables in the dashboard

   For **Netlify deployment**:
   - Go to Site settings → Environment variables
   - Add these variables

## Deploy to Vercel (Recommended - Free)

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables (see above)
6. Click "Deploy"
7. Done! Your site is live

## Deploy to Netlify (Alternative - Free)

1. Push your code to GitHub
2. Go to https://netlify.com
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Add environment variables (see above)
7. Click "Deploy site"
8. Done!

## Update Contact Information

Before deploying, update the contact information in `components/Contact.tsx`:
- Phone number
- Email address
- Location/Address

## Custom Domain (Optional)

Both Vercel and Netlify offer free custom domains:
- Vercel: Add domain in project settings
- Netlify: Add domain in Domain settings

