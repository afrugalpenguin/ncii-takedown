# Deployment

## Overview

The NCII Takedown Tool is designed for static deployment. It can be hosted on any static file server, CDN, or platform that serves HTML/CSS/JS.

## Build for Production

```bash
npm run build
```

This creates an optimised production build in the `.next` directory.

## Static Export

To generate a fully static site:

1. Update `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
};

export default nextConfig;
```

2. Build:

```bash
npm run build
```

3. The static files will be in the `out/` directory.

## Deployment Options

### Vercel (Recommended)

1. Push to GitHub/GitLab/Bitbucket
2. Import project in Vercel dashboard
3. Deploy automatically on push

No configuration needed — Vercel detects Next.js automatically.

### Netlify

1. Push to Git provider
2. Import in Netlify dashboard
3. Build command: `npm run build`
4. Publish directory: `out` (if using static export) or `.next` (if using Netlify's Next.js plugin)

### GitHub Pages

1. Enable static export in `next.config.mjs`
2. Build: `npm run build`
3. Deploy `out/` directory to `gh-pages` branch
4. Enable GitHub Pages in repository settings

### Self-Hosted (Nginx)

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/ncii-takedown-tool/out;
    index index.html;

    location / {
        try_files $uri $uri/ $uri.html =404;
    }
}
```

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test the full user flow (details → platforms → review → tracker)
- [ ] Verify localStorage works (data persists on refresh)
- [ ] Check all external links open correctly
- [ ] Verify copy-to-clipboard functionality works
- [ ] Test on mobile devices
- [ ] Check accessibility (keyboard navigation, screen readers)

## Security Headers (Recommended)

Add these headers for production:

```
Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com;
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
```

## Monitoring

Since there's no backend, traditional monitoring isn't needed. Consider:

- Uptime monitoring (e.g., UptimeRobot) to verify the site is accessible
- Periodically check that platform reporting URLs are still valid
