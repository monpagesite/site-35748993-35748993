# 미래 부동산 — Premium Real Estate Marketing Website

A sophisticated, production-ready marketing website for a premium real estate brokerage in Seoul and the metropolitan area.

## 🏢 Business Overview

**미래 부동산** (Mirae Real Estate) is a licensed real estate brokerage specializing in:
- Residential & commercial property sales
- Property rentals and leasing
- Mortgage loan calculation services
- Legal advisory and contract management
- Secure transaction guarantees

## 🎨 Design System

### Aesthetic Direction
Classic Professional meets Dark Luxury — Editorial serif headings with refined sans-serif body text, navy/charcoal palette with gold accent, asymmetric layouts with generous whitespace, and scroll-triggered fade-up animations.

### Color Palette
- **Primary**: #1A2332 (deep navy)
- **Secondary**: #2C3E50 (charcoal blue)
- **Accent**: #D4AF37 (antique gold)
- **Background**: #FAFAF9 (warm off-white)
- **Surface**: #F5F3F0 (light warm gray)

### Typography
- **Headings**: Playfair Display (serif, weight 700)
- **Body**: DM Sans (sans-serif, weight 400/500/600)

## 🚀 Features

- ⚡️ **Vite** - Lightning-fast build tool
- ⚛️ **React 18** - Latest React with hooks
- 🔷 **TypeScript** - Full type safety
- 🎨 **Tailwind CSS** - Utility-first styling
- 🎯 **Lucide React** - Beautiful icons
- 📱 **Fully Responsive** - Mobile-first design
- ♿️ **Accessible** - WCAG AA compliant
- 🎭 **Scroll Animations** - Intersection Observer based

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/              # React components
│   ├── Header.tsx          # Navigation header
│   ├── HeroSection.tsx     # Hero with CTA
│   ├── ServicesSection.tsx # Service offerings grid
│   ├── LoanCalculatorSection.tsx # Interactive loan calculator
│   ├── FeaturedListingsSection.tsx # Property listings
│   ├── TrustSignalsSection.tsx # Credentials & stats
│   ├── ContactSection.tsx  # Contact form & info
│   └── Footer.tsx          # Site footer
├── lib/
│   └── siteContent.ts      # All site copy and data
├── types/
│   └── index.ts            # TypeScript type definitions
├── App.tsx                 # Main application component
├── main.tsx                # Application entry point
└── index.css               # Global styles with design tokens
```

## 🎯 Page Sections

1. **Hero** — Bold headline, value proposition, operating hours badge
2. **Services** — 4-card grid explaining core offerings
3. **Loan Calculator** — Interactive mortgage calculator tool
4. **Featured Listings** — Recent property showcases
5. **Trust Signals** — Licensed broker credentials + success stats
6. **Contact** — Phone CTA, office info, contact form
7. **Footer** — Full contact details, business registration, navigation

## 🎨 Design Principles

- **Asymmetric layouts** with 60/40 splits for visual interest
- **Generous whitespace** (py-20 md:py-32 section spacing)
- **Editorial typography** with Playfair Display for headings
- **Scroll-triggered animations** using IntersectionObserver
- **Restrained color usage** - accent color for CTAs and highlights only
- **Depth through shadow and layering** - subtle shadows and borders
- **Professional imagery** - tasteful Unsplash photos matching the business

## 🔧 Customization

All site content is centralized in `src/lib/siteContent.ts`:
- Contact information
- Service descriptions
- Property listings
- Form fields
- Navigation links

To update content, simply edit this file. No need to hunt through components.

## 📱 Responsive Design

- Mobile: Single column, hamburger menu
- Tablet: 2-column grids
- Desktop: Full 3-4 column layouts
- All touch targets meet minimum 44x44px size

## ♿️ Accessibility

- Semantic HTML5 elements
- ARIA labels on icon-only buttons
- Keyboard navigation support
- Focus visible states
- Color contrast meets WCAG AA standards
- Alt text on all images

## 🚀 Deployment

This project is optimized for deployment on Vercel, Netlify, or any static hosting platform:

```bash
npm run build
# Upload the dist/ folder to your host
```

## 📄 License

© 2024 미래 부동산. All rights reserved.

---

**Built with attention to detail** — This is not a generic template. Every element is crafted specifically for a premium real estate business.
