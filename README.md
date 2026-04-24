# Pranav Suhas Konduru Portfolio

A two-page React portfolio built with Vite, React Router, and standard CSS.

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Vercel Deployment

Import the GitHub repository into Vercel and use these settings:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The included `vercel.json` rewrites all routes to `index.html` so `/projects`
works on refresh.
