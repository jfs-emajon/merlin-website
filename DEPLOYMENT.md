# Deployment Guide for Merlin Website

## Quick Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy from this directory:
```bash
vercel
```

3. Follow the prompts:
   - Set up and deploy: Yes
   - Which scope: Select your account
   - Link to existing project? No
   - Project name: merlin-website (or your choice)
   - Directory: ./ (current directory)
   - Build settings: Accept defaults (auto-detected)

### Option 2: Deploy via GitHub

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit: Merlin landing page"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

## Custom Domain Setup (GoDaddy)

### Step 1: Add Domain to Vercel

1. Go to your project on Vercel Dashboard
2. Navigate to Settings → Domains
3. Add your domain (e.g., `merlin.com`)
4. Vercel will provide DNS records

### Step 2: Configure GoDaddy DNS

1. Log into GoDaddy
2. Go to My Domains → Select your domain → DNS

3. **Remove existing records:**
   - Delete any existing A records for `@`
   - Delete any existing CNAME for `www`
   - Keep MX records (for email)

4. **Add new records:**

   | Type | Name | Value | TTL |
   |------|------|-------|-----|
   | A | @ | 76.76.21.21 | 600 |
   | CNAME | www | cname.vercel-dns.com | 600 |

5. Save changes

### Step 3: Verify

- DNS propagation takes 5-30 minutes
- Check status at: https://dnschecker.org
- Your site will be available at both:
  - `https://yourdomain.com`
  - `https://www.yourdomain.com`

## Environment Variables (Optional)

If you need environment variables:

1. In Vercel Dashboard → Settings → Environment Variables
2. Add your variables:
   - `NEXT_PUBLIC_SITE_URL`: Your production URL
   - Any API keys (without NEXT_PUBLIC_ prefix for security)

## Production Checklist

- [ ] Remove console.log statements
- [ ] Test email capture functionality
- [ ] Verify meta tags for SEO
- [ ] Test on mobile devices
- [ ] Check loading performance
- [ ] Verify SSL certificate (automatic with Vercel)

## Monitoring

### Vercel Analytics (Optional)

1. Enable in Vercel Dashboard
2. Install package:
```bash
npm install @vercel/analytics
```

3. Add to `app/layout.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

// In body
<Analytics />
```

## Troubleshooting

### Domain Not Working?

1. **Check DNS propagation:**
   - Use https://dnschecker.org
   - Can take up to 48 hours (usually 5-30 minutes)

2. **Verify GoDaddy settings:**
   - Ensure no conflicting A or CNAME records
   - Check that you're editing the correct domain

3. **Check Vercel:**
   - Domain should show "Valid Configuration" in Vercel Dashboard
   - SSL certificate should be issued (automatic)

### Build Errors?

1. Check Node version: Should be 18+
2. Clear cache: `rm -rf .next node_modules`
3. Reinstall: `npm install`
4. Rebuild: `npm run build`

### Email Not Working?

Remember: This only affects your website, not email!
- MX records remain unchanged
- Google Workspace continues working
- Only A and CNAME records changed

## Support

- Vercel Docs: https://vercel.com/docs
- GoDaddy Support: https://www.godaddy.com/help
- Next.js Docs: https://nextjs.org/docs