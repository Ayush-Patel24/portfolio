# Ayush Patel — Portfolio

A fast, responsive, single-page developer portfolio built with React, Vite, and Tailwind CSS.

## Features

- **Single-file content management**: All portfolio data lives in `src/data/portfolio.js`.
- **Dark & light theme**: Defaults to your system `prefers-color-scheme` and persists manual toggles in `localStorage`.
- **Accessible & responsive**: Semantic HTML, keyboard focus rings, `prefers-reduced-motion` support, and mobile-first layout tested at `360px`, `768px`, and `1440px`.
- **Resume download**: Add your `resume.pdf` file to `public/resume.pdf` to enable the "Download Resume" button.

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

### Option 1: Vercel Dashboard (Recommended)
1. Push this `portfolio` directory to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the detected **Vite** preset:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
```

Follow the prompts to deploy. Use `vercel --prod` for production deployments.
