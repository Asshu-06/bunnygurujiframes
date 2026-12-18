# Deployment Guide for Banny Guruji

## Deploy to Vercel (Recommended)

### Option 1: Using Vercel CLI (Fastest)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```
   - Follow the prompts
   - Accept default settings
   - Your site will be live!

4. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

### Option 2: Using Vercel Dashboard (Easiest)

1. Go to [https://vercel.com](https://vercel.com)
2. Sign up or login
3. Click "Add New Project"
4. Import your GitHub repository (or upload the folder)
5. Vercel will auto-detect Vite settings
6. Click "Deploy"
7. Done! Your site is live

### Build Settings (Auto-detected by Vercel)
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

---

## Deploy to Netlify

### Option 1: Using Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**:
   ```bash
   netlify login
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

### Option 2: Using Netlify Dashboard

1. Go to [https://app.netlify.com](https://app.netlify.com)
2. Click "Add new site" > "Deploy manually"
3. Drag and drop your `dist` folder (after building)
4. Done!

### Build Settings
- **Build command**: `npm run build`
- **Publish directory**: `dist`

---

## Before Deploying - Important Steps

### 1. Build Locally First (Test)
```bash
npm run build
npm run preview
```
Visit `http://localhost:3000` to test the production build

### 2. Check for Errors
```bash
npm run check
```

### 3. Run Tests
```bash
npm test
```

---

## Files Created for Deployment

✅ **vercel.json** - Handles SPA routing (no 404 errors)
✅ **public/_redirects** - For Netlify compatibility
✅ **netlify.toml** - Already exists
✅ **.htaccess** - Already exists for Apache servers

---

## What These Files Do

### vercel.json
- Redirects all routes to index.html
- Prevents 404 errors on page refresh
- Enables client-side routing

### public/_redirects
- Same purpose for Netlify
- Handles all routes through React Router

---

## Quick Deployment Steps (Vercel)

```bash
# 1. Build the project
npm run build

# 2. Install Vercel CLI (if needed)
npm install -g vercel

# 3. Login
vercel login

# 4. Deploy
vercel --prod
```

---

## After Deployment

### Your site will be available at:
- **Vercel**: `https://your-project-name.vercel.app`
- **Netlify**: `https://your-project-name.netlify.app`

### Custom Domain
Both Vercel and Netlify allow you to add a custom domain in their dashboards.

---

## Troubleshooting

### If you get 404 errors:
1. Make sure `vercel.json` exists in the root
2. Clear Vercel cache and redeploy
3. Check that React Router is using `BrowserRouter` (not `HashRouter`)

### If images don't load:
1. Make sure all images are in the `public/images` folder
2. Use absolute paths: `/images/logo.PNG`
3. Check image file names (case-sensitive)

### If build fails:
1. Run `npm run check` locally
2. Fix TypeScript errors
3. Run `npm run build` locally to test
4. Commit and redeploy

---

## Environment Variables (If Needed)

If you need environment variables:

1. Create `.env` file locally (don't commit)
2. Add variables to Vercel/Netlify dashboard:
   - Vercel: Settings > Environment Variables
   - Netlify: Site settings > Environment variables

---

## Support

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- Vite Docs: https://vitejs.dev/guide/static-deploy.html
