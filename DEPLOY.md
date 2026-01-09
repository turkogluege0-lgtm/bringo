# Quick Netlify Deployment Guide

## Method 1: Drag & Drop (Easiest - 2 Minutes)

1. **Build the project:**
   ```bash
   npm install
   npm run build
   ```

2. **Deploy:**
   - Visit [Netlify Drop](https://app.netlify.com/drop)
   - Drag and drop the `dist` folder
   - Your site is live instantly!

---

## Method 2: GitHub + Netlify (Recommended for Teams)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: TrendForge AI"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Netlify auto-detects settings from `netlify.toml`
   - Click "Deploy site"

3. **Automatic deployments:**
   - Every git push automatically rebuilds and deploys
   - Perfect for continuous updates

---

## Method 3: Netlify CLI (For Developers)

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   npm run build
   netlify deploy --prod
   ```

---

## Custom Domain Setup

After deployment on Netlify:

1. Go to "Domain settings" in your Netlify dashboard
2. Click "Add custom domain"
3. Follow the DNS configuration instructions
4. Netlify provides free SSL certificates automatically

---

## Environment Variables

This project requires no environment variables - it's completely static!

---

## Troubleshooting

**Build fails on Netlify:**
- Check Node version (should be 18+)
- Add `netlify.toml` to your repository
- Ensure `package-lock.json` is committed

**404 on page refresh:**
- Verify `netlify.toml` includes the redirect rule
- This is already configured in the project

**Slow initial load:**
- Run `npm run build` to create optimized production bundle
- Netlify automatically serves compressed assets

---

## Post-Deployment Checklist

- [ ] Test on mobile devices
- [ ] Check all animations work
- [ ] Try different keywords in the generator
- [ ] Update footer with your name
- [ ] Share on social media!

---

## Need Help?

- [Netlify Documentation](https://docs.netlify.com/)
- [Netlify Support](https://www.netlify.com/support/)
- Check the main README.md for customization options
