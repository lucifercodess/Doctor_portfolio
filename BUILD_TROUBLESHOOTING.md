# Build Troubleshooting Guide

## If Build Fails on Vercel

### Common Issues and Solutions:

1. **Missing Environment Variables**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add all variables from `env.example` (or they'll use defaults)
   - Redeploy after adding variables

2. **Next.js Version Issues**
   - The package.json has been updated to Next.js 14.2.18 (patched version)
   - Make sure to run `npm install` locally and commit the updated `package-lock.json`

3. **TypeScript Errors**
   - Run `npm run build` locally first to catch any TypeScript errors
   - Fix any errors before pushing to GitHub

4. **Missing Dependencies**
   - Make sure `node_modules` is NOT committed (it's in .gitignore)
   - Vercel will install dependencies automatically

### Steps to Fix:

1. **Update dependencies locally:**
   ```bash
   npm install
   ```

2. **Test build locally:**
   ```bash
   npm run build
   ```
   If this fails locally, fix the errors before deploying.

3. **Commit and push:**
   ```bash
   git add .
   git commit -m "Fix build issues"
   git push
   ```

4. **Check Vercel build logs:**
   - Go to your Vercel dashboard
   - Click on the failed deployment
   - Check the "Build Logs" tab for the actual error message
   - The error will tell you exactly what's wrong

### Environment Variables in Vercel:

Even though the code has defaults, it's good practice to add them in Vercel:
- Go to Project Settings → Environment Variables
- Add each variable from `env.example`
- Make sure to add them for "Production", "Preview", and "Development" environments
- Redeploy after adding

### If Still Failing:

Share the full build log error message (the part after the warnings) and I can help debug further.

