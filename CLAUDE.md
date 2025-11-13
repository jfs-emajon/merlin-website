# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Merlin Website** - A professional "Coming Soon / Stealth Mode" landing page for Merlin, an AI-powered business intelligence platform. Features an animated owl logo, network visualization background, and email capture for waitlist signups.

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **Package Manager:** npm

## Repository Structure

```
website/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Landing page component
│   ├── layout.tsx           # Root layout with metadata
│   └── globals.css          # Global styles and Tailwind directives
├── components/              # Reusable React components
│   ├── OwlLogo.tsx         # SVG owl logo with animations
│   ├── NetworkBackground.tsx # Canvas-based network animation
│   └── EmailCapture.tsx    # Email waitlist signup form
├── public/                  # Static assets (currently empty)
├── tailwind.config.ts       # Tailwind configuration with Merlin color palette
├── postcss.config.mjs       # PostCSS configuration
├── next.config.mjs          # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
├── vercel.json             # Vercel deployment settings
└── .gitignore              # Git ignore rules
```

## Common Development Commands

### Start Development Server
```bash
npm run dev
# Runs on http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
# Install Vercel CLI if needed
npm install -g vercel

# Deploy
vercel
```

## Architecture Notes

### Design System
The website uses a dark theme with teal/cyan accents matching the Merlin brand:
- Primary colors: `merlin-teal` (#4DD0E1), `merlin-cyan` (#00BCD4)
- Background: `merlin-darker` (#050A14), `merlin-dark` (#0A0F1C)
- Accent: `merlin-gold` (#FFD700), `merlin-amber` (#FFC107)

### Component Architecture
- **OwlLogo:** Self-contained SVG component with built-in animations
- **NetworkBackground:** Canvas-based particle system with connection lines
- **EmailCapture:** Form component with local state management

### Animations
- CSS animations defined in Tailwind config and inline styles
- Canvas animations use requestAnimationFrame for smooth performance
- Pulse, float, and glow effects for visual interest

## Deployment Configuration

### Vercel Setup
1. Connect GitHub repository to Vercel
2. Framework preset: Next.js (auto-detected)
3. Build command: `npm run build`
4. Output directory: `.next`

### Custom Domain (GoDaddy)
DNS records for custom domain:
- A Record: `@` → `76.76.21.21`
- CNAME: `www` → `cname.vercel-dns.com`

### Environment Variables
Currently no environment variables are required. Future integrations may use:
- `NEXT_PUBLIC_SITE_URL` - Production URL
- Email service API keys (when implementing backend)

## Development Workflow

### Adding New Features
1. Create components in `components/` directory
2. Import and use in `app/page.tsx`
3. Add styles using Tailwind utility classes
4. Update types in component files as needed

### Modifying Content
- Main content: Edit `app/page.tsx`
- Meta tags: Update `app/layout.tsx`
- Colors/theme: Modify `tailwind.config.ts`
- Global styles: Edit `app/globals.css`

### Email Capture Integration
The current email capture is frontend-only. To integrate with a backend:
1. Create API route in `app/api/waitlist/route.ts`
2. Update `EmailCapture.tsx` to POST to API endpoint
3. Add email service SDK (SendGrid, Mailchimp, etc.)
4. Store emails in database or email service

## Key Design Decisions

### Why Next.js App Router?
- Modern React features with Server Components
- Built-in optimization and performance
- Excellent Vercel integration
- TypeScript-first development

### Why Tailwind CSS?
- Rapid prototyping with utility classes
- Consistent design system
- Small production bundle size
- Easy responsive design

### Why Canvas for Background?
- Better performance than CSS/SVG animations for many particles
- Smooth 60fps animations
- No impact on React re-renders

## Important Notes

### Performance
- Network animation is throttled to 50 particles for performance
- Canvas renders on separate layer to avoid repaints
- Images should be optimized before adding to `public/`

### Browser Compatibility
- Requires modern browsers with Canvas API support
- CSS Grid and Flexbox for layout
- ES6+ JavaScript features

### Future Enhancements
When expanding beyond landing page:
1. Add additional pages in `app/` directory
2. Implement authentication (NextAuth.js recommended)
3. Add backend API routes in `app/api/`
4. Consider state management (Zustand/Redux) for complex features
5. Add analytics (Google Analytics, Vercel Analytics)

## Testing

Currently no tests implemented. For future testing:
- Unit tests: Jest + React Testing Library
- E2E tests: Playwright or Cypress
- Run tests: `npm test` (after configuration)