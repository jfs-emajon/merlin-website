# Merlin Website

A professional landing page for Merlin - AI-Powered Business Intelligence platform.

## Features

- 🎨 Modern, dark-themed design matching Merlin brand identity
- 🦉 Animated owl logo with network visualization
- ✨ Interactive network background animation
- 📧 Email capture for waitlist
- 📱 Fully responsive design
- ⚡ Built with Next.js 14 and TypeScript
- 🎭 Tailwind CSS for styling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Custom Domain Setup (GoDaddy → Vercel)

1. In Vercel Dashboard:
   - Go to Settings → Domains
   - Add your custom domain

2. In GoDaddy DNS Settings:
   - Add A Record: `@` → `76.76.21.21`
   - Add CNAME: `www` → `cname.vercel-dns.com`
   - Remove any conflicting records

3. Wait 5-30 minutes for DNS propagation

## Project Structure

```
website/
├── app/              # Next.js App Router pages
│   ├── page.tsx      # Landing page
│   ├── layout.tsx    # Root layout
│   └── globals.css   # Global styles
├── components/       # React components
│   ├── OwlLogo.tsx   # Merlin owl logo
│   ├── NetworkBackground.tsx # Animated background
│   └── EmailCapture.tsx # Email signup form
├── public/           # Static assets
├── tailwind.config.ts # Tailwind configuration
└── package.json      # Dependencies
```

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:
```js
merlin: {
  dark: "#0A0F1C",
  darker: "#050A14",
  teal: "#4DD0E1",
  cyan: "#00BCD4",
  blue: "#1E3A5F",
  gold: "#FFD700",
  amber: "#FFC107",
}
```

### Content

Update the landing page content in `app/page.tsx`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **Font:** Inter

## License

Copyright © 2025 Merlin. All rights reserved.
CONFIDENTIAL AND PROPRIETARY