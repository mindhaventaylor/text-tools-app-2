# Deployment Guide

## Quick Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and your app will be live!

## Deploy to Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod
```

## Deploy to Any Node.js Host

1. Build the standalone version:
```bash
npm run build
```

2. Copy these folders to your server:
   - `.next/standalone/`
   - `.next/static/`
   - `public/`

3. Run on server:
```bash
cd .next/standalone
PORT=3000 node server.js
```

## Environment Variables

No environment variables are required for basic functionality. The app uses mock data for plagiarism detection.

## System Requirements

- Node.js 18.19.0 or higher (20.9.0+ recommended for latest Next.js)
- 512MB RAM minimum
- 100MB disk space

## Production Checklist

- [ ] Build completes successfully
- [ ] All three tabs work (Sort, Grammar, Plagiarism)
- [ ] File upload/download works
- [ ] API endpoints respond correctly
- [ ] Responsive design works on mobile
- [ ] No console errors

## Troubleshooting

### Build Fails
- Check Node.js version: `node --version`
- Clear cache: `rm -rf .next node_modules package-lock.json && npm install -g`
- Rebuild: `npm run build`

### Runtime Errors
- Check server logs
- Verify all files are copied (especially .next/static and public)
- Ensure PORT environment variable is set

### API Not Working
- Verify API routes are included in build
- Check network requests in browser DevTools
- Test API endpoints directly with curl
