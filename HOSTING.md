# How to Host Your Portfolio - Step by Step Guide

## 🚀 Option 1: Vercel (Recommended - Easiest & Free)

### Step 1: Push Code to GitHub

1. **Create a GitHub account** (if you don't have one): https://github.com
2. **Create a new repository**:
   - Click the "+" icon → "New repository"
   - Name it: `mummy-portfolio` (or any name you like)
   - Make it **Public** (free hosting requires public repo)
   - Click "Create repository"

3. **Push your code to GitHub**:
   ```bash
   # In your project folder, run these commands:
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mummy-portfolio.git
   git push -u origin main
   ```
   (Replace `YOUR_USERNAME` with your GitHub username)

### Step 2: Deploy on Vercel

1. **Go to Vercel**: https://vercel.com
2. **Sign up/Login** with your GitHub account
3. **Click "Add New Project"**
4. **Import your repository**:
   - Select the `mummy-portfolio` repository
   - Click "Import"
5. **Configure project** (usually auto-detected):
   - **Project Name**: Change this to `drpoonam` (or whatever you want)
     - This will make your URL: `https://drpoonam.vercel.app`
   - Framework Preset: Next.js (auto-detected)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
6. **Click "Deploy"**
7. **Wait 1-2 minutes** for deployment
8. **Done!** Your site is live at: `https://drpoonam.vercel.app`

**Note:** You can change the project name anytime after deployment:
- Go to your project in Vercel dashboard
- Click "Settings" → "General"
- Change the "Project Name" field
- Save changes

### Step 3: Custom Domain (Optional)

1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., `drpoonamdubey.com`)
4. Follow the DNS setup instructions

---

## 🌐 Option 2: Netlify (Alternative - Also Free)

### Step 1: Push Code to GitHub
(Same as Vercel Step 1)

### Step 2: Deploy on Netlify

1. **Go to Netlify**: https://netlify.com
2. **Sign up/Login** with your GitHub account
3. **Click "Add new site" → "Import an existing project"**
4. **Select your repository**
5. **Configure build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. **Click "Deploy site"**
7. **Wait 2-3 minutes** for deployment
8. **Done!** Your site is live at: `https://random-name.netlify.app`

---

## 📝 Quick Checklist Before Deploying

- ✅ All contact information is correct
- ✅ Doctor's name is updated everywhere
- ✅ Test the site locally: `npm run dev`
- ✅ Make sure everything looks good on mobile

---

## 🎯 After Deployment

1. **Test your live site** on mobile and desktop
2. **Share the URL** with patients
3. **Optional**: Add Google Analytics for tracking visitors
4. **Optional**: Set up a custom domain for professional look

---

## 💡 Tips

- **Vercel** is recommended because it's made by the Next.js creators
- Both platforms offer **free SSL certificates** (HTTPS)
- Both platforms **auto-deploy** when you push code to GitHub
- You can **preview changes** before making them live
- Both platforms have **free tier** that's perfect for portfolios

---

## 🆘 Troubleshooting

**Build fails?**
- Make sure all dependencies are in `package.json`
- Check the build logs in Vercel/Netlify dashboard

**Site not loading?**
- Check if the build completed successfully
- Verify all files were pushed to GitHub

**Need help?**
- Check Vercel docs: https://vercel.com/docs
- Check Netlify docs: https://docs.netlify.com

