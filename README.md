# Cold Jet Product Landing Page

A modern, responsive landing page for the **AeroPro X7** dry ice blasting system, inspired by Cold Jet's design and technology. Built with Next.js, TypeScript, and Tailwind CSS with full SEO support, SSR, and smooth animations.

## 🚀 Live Demo

**Production URL**: [https://cj-interview.vercel.app](https://cj-interview.vercel.app)

## 📋 Project Overview

This is a single-page product landing page showcasing the fictional **AeroPro X7** dry ice blasting system. The page is inspired by Cold Jet's design language, content structure, and dry ice technology, featuring:

- **SEO Optimized**: Complete meta tags, Open Graph, Twitter cards, canonical URLs, sitemap, and robots.txt
- **Server-Side Rendered (SSR)**: All components are SSR-ready for optimal performance
- **Responsive Design**: Mobile-first approach with smooth animations
- **Modern Stack**: Next.js 16 App Router, TypeScript, Tailwind CSS v4

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript + React 19
- **Styling**: Tailwind CSS v4
- **Code Quality**: ESLint, Prettier, Husky, lint-staged
- **Deployment**: Vercel (auto-deploy on `main` branch)

## 📦 Installation

```bash
# Install dependencies
yarn install
# or
npm install
```

## 🔧 Development

### Run Development Server

```bash
yarn dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build TypeScript

```bash
yarn type-check
# or
npm run type-check
```

### Format Code

```bash
yarn format
# or
npm run format
```

### Check Formatting

```bash
yarn format:check
# or
npm run format:check
```

## 🔐 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NEXT_PUBLIC_BASE_URL=https://cj-interview.vercel.app
```

**Note**: The `NEXT_PUBLIC_BASE_URL` is used for:

- Canonical URLs in SEO metadata
- Sitemap generation
- Robots.txt configuration

## 🎯 Git Hooks (Husky)

This project uses **Husky** for Git hooks:

- **Pre-commit**: Automatically runs:
  - `lint-staged` (formats and lints staged files)
  - `type-check` (TypeScript type checking)

This ensures code quality and consistency before commits.

### Lint-Staged Configuration

Automatically formats and lints staged files:

- `*.{ts,tsx,js,jsx}`: Prettier + ESLint
- `*.{json,css,md}`: Prettier

## 🏗️ Build & Deploy

### Build for Production

```bash
yarn build
# or
npm run build
```

### Deploy

The project is configured for **Vercel** deployment:

1. **Trigger**: Automatic deployment on push to `main` branch
2. **Domain**: [https://cj-interview.vercel.app](https://cj-interview.vercel.app)
3. **Build Command**: `yarn build` (or `npm run build`)
4. **Output Directory**: `.next`

To deploy:

1. Push changes to the `main` branch
2. Vercel will automatically build and deploy

## 📄 Project Structure

```
coldjet/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main landing page
│   ├── not-found.tsx       # 404 page
│   ├── robots.ts           # Robots.txt generator
│   ├── sitemap.xml/        # Sitemap route handler
│   └── globals.css         # Global styles & Tailwind config
├── components/             # React components
│   ├── header.tsx         # Site header/navigation
│   ├── hero.tsx           # Hero section
│   ├── applications.tsx   # Applications showcase
│   ├── sustainability.tsx # Sustainability section
│   ├── specifications.tsx # Technical specs table
│   ├── testimonial.tsx    # Customer testimonials
│   ├── countdown-offer.tsx # Limited-time offer
│   ├── contact-section.tsx # Contact/CTA section
│   └── footer.tsx         # Site footer
├── lib/                    # Utilities & constants
│   ├── aeropro.ts         # Product data & SEO metadata
│   └── utils.ts           # Utility functions
├── hooks/                  # Custom React hooks
│   └── use-scroll-animation.ts # Scroll animation hook
├── public/                 # Static assets
│   ├── coldjet-logo.svg   # Logo
│   ├── quote.svg          # Quote icon
│   └── ...                # Other SVG icons
└── .husky/                # Git hooks
    └── pre-commit         # Pre-commit hook script
```

## 🎨 Features

### SEO Optimization

- ✅ Meta tags (title, description, keywords)
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card metadata
- ✅ Canonical URLs
- ✅ Favicon configuration
- ✅ Sitemap.xml (`/sitemap.xml`)
- ✅ Robots.txt (`/robots.txt`)

### Components

All components are **Server-Side Rendered (SSR)** for optimal performance:

- **Header**: Fixed navigation with smooth scroll
- **Hero**: Product introduction with stats
- **Video Section**: Embedded YouTube video
- **Countdown Offer**: 48-hour limited-time offer with timer
- **Applications**: Industry use cases with cards
- **Sustainability**: Environmental benefits
- **Specifications**: Technical specifications table
- **Testimonials**: Customer testimonials grid
- **Contact Section**: Quote request form

### Animations

- Smooth scroll animations on page load
- Hover effects on interactive elements
- Scroll-triggered animations (using Intersection Observer)
- Staggered animations for lists and grids
- Smooth transitions throughout

## 📱 Responsive Design

The page is fully responsive with breakpoints:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔍 SEO & Metadata

SEO configuration is centralized in `lib/aeropro.ts`:

- **Title**: "AeroPro X7 Dry Ice Blasting System | Cold Jet Inspired"
- **Description**: Optimized for search engines (155 characters)
- **Keywords**: Cold Jet, dry ice blasting, industrial cleaning, etc.
- **Open Graph**: Complete social media preview support
- **Twitter Cards**: Large image card format

## 🖼️ Images

Images are loaded from Cold Jet's website:

- Configured in `next.config.ts` with `remotePatterns`
- Optimized using Next.js `Image` component
- External images use `unoptimized` prop for remote assets

## 📝 Code Quality

- **TypeScript**: Full type safety
- **ESLint**: Code linting with Next.js config
- **Prettier**: Code formatting
- **Husky**: Pre-commit hooks
- **lint-staged**: Format/lint only staged files

## 🚦 Available Scripts

```bash
yarn dev          # Start development server
yarn build        # Build for production
yarn start        # Start production server
yarn lint         # Run ESLint
yarn format       # Format code with Prettier
yarn format:check # Check code formatting
yarn type-check   # Type-check TypeScript
```

## 📚 Key Files

- `app/layout.tsx`: Root layout with SEO metadata
- `app/page.tsx`: Main landing page component
- `lib/aeropro.ts`: Product data, constants, and SEO metadata
- `next.config.ts`: Next.js configuration (image domains, etc.)
- `.prettierrc`: Prettier configuration
- `.husky/pre-commit`: Git pre-commit hook

## 🌐 Deployment

**Platform**: Vercel  
**Domain**: https://cj-interview.vercel.app  
**Branch**: `main` (auto-deploy)  
**Build Command**: `yarn build`

## 📄 License

This is a project demonstration inspired by Cold Jet's design and technology.

## 🙏 Credits

- Design inspiration: [Cold Jet](https://www.coldjet.com/)
- Images: Cold Jet website assets
- Icons: Custom SVG icons

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
