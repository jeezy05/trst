# Vercel Deployment Guide

## ✅ Completed Pre-Deployment Setup

The following have already been completed:

1. **✓ Figma Asset Imports Fixed** - Replaced all Figma asset imports with relative paths
2. **✓ Build Verification** - Production build tested successfully (`npm run build`)
3. **✓ Environment Variables Setup** - Created `.env.example` with required config
4. **✓ Base URL Configuration** - Updated SealView to use `VITE_APP_BASE_URL` env variable
5. **✓ vercel.json Configuration** - Already optimized for SPA routing

### Build Output
```
✓ 2053 modules transformed
✓ Built in 7.79s
Output: dist/ directory (production-ready)
```

---

## 📋 Remaining Steps for Deployment

### Option A: Deploy via Git Integration (Recommended)

1. **Commit the changes**
   ```bash
   git add .
   git commit -m "build: prepare for Vercel deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Sign in with GitHub/GitLab/Bitbucket account
   - Click "Add New..." → "Project"
   - Select your repository
   - Click "Import"

3. **Configure Environment Variables in Vercel Dashboard**
   - Go to Project Settings → Environment Variables
   - Add the following variables:
   
   ```
   VITE_APP_BASE_URL = https://your-domain.com
   VITE_API_BASE_URL = https://api.your-domain.com (if applicable)
   VITE_ENVIRONMENT = production
   ```

4. **Deploy**
   - Vercel will automatically build and deploy on every push to main
   - Or click "Deploy" in the Vercel dashboard

---

### Option B: Deploy via Vercel CLI

1. **Authenticate with Vercel**
   ```bash
   vercel login
   ```
   - Follow the prompts to generate an authentication token
   - Paste the token when prompted

2. **Deploy to production**
   ```bash
   vercel --prod
   ```

3. **Set Environment Variables**
   - Via CLI:
   ```bash
   vercel env add VITE_APP_BASE_URL
   vercel env add VITE_API_BASE_URL
   ```
   - Or update in Vercel Dashboard → Project Settings → Environment Variables

---

## 🔒 Environment Variables Guide

| Variable | Required | Example | Purpose |
|----------|----------|---------|---------|
| `VITE_APP_BASE_URL` | Yes | `https://trst.com` | App base URL for generating seal links |
| `VITE_API_BASE_URL` | No | `https://api.trst.com` | API endpoint for backend calls |
| `VITE_ENVIRONMENT` | No | `production` | Environment identification |
| `VITE_ANALYTICS_ID` | No | `GA-XXXX` | Analytics tracking ID |

---

## 🚀 Deployment Checklist

Before deploying, verify:

- [ ] Git commits are pushed to main branch
- [ ] Build succeeds locally: `npm run build`
- [ ] No build warnings or errors
- [ ] `.env.example` is in repository (for documentation)
- [ ] Environment variables are set in Vercel dashboard
- [ ] `vercel.json` configuration is preserved
- [ ] API endpoints are configured correctly (if applicable)

---

## ✅ Post-Deployment Steps

1. **Test the Live Application**
   - Open the Vercel deployment URL
   - Test homepage navigation
   - Test routing between pages
   - Check browser console for errors
   - Verify environment variables are loaded

2. **Monitor Deployment**
   - Check Vercel Dashboard for deployment status
   - Monitor error logs if issues occur
   - Enable Vercel Analytics for performance insights

3. **Custom Domain Setup (Optional)**
   - In Vercel Dashboard → Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

4. **Configure Git Integration (Optional)**
   - Enable automatic deployments on git push
   - Configure preview deployments for Pull Requests
   - Set up production branch (default: main)

---

## 🔍 Build Information

- **Build Command**: `vite build`
- **Output Directory**: `dist/`
- **Framework**: React 18.3.1 + TypeScript
- **Build Tool**: Vite 6.3.5
- **CSS**: Tailwind CSS 4.1.12

---

## 📊 Performance Notes

- Current bundle size: ~543KB JS, ~97KB CSS (minified)
- Consider implementing code-splitting for better performance
- Enable Vercel Analytics for real-world performance data

---

## 🆘 Troubleshooting

### Vercel CLI Authentication Error
```
Error: The specified token is not valid
```
**Solution**: Run `vercel login` and generate a new authentication token

### Build Fails with Asset Import Error
```
Could not resolve "../assets/..."
```
**Solution**: Verify relative asset paths are correct relative to file location

### Environment Variables Not Loading
**Solution**: 
- Verify variables are set in Vercel Dashboard (not just locally)
- Redeploy after adding environment variables
- Check that variable names start with `VITE_` for client-side access

### 404 on Route Navigation
**Solution**: 
- This is handled by `vercel.json` SPA routing config
- All routes redirect to `index.html` for React Router
- If still occurring, verify `vercel.json` is deployed correctly

---

## 📚 Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Router Deployment](https://reactrouter.com/start/deployment)
- [Environment Variables in Vercel](https://vercel.com/docs/systems/environment-variables)

