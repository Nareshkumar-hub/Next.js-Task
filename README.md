# AETHER Studio — Design Agency Homepage

This repository contains the submission for the **Next.js Developer Internship Task**. It is a modern, high-performance, and visually premium Design Agency Homepage built from scratch using Next.js (App Router), TypeScript, and CSS Modules (Vanilla CSS).

---

## 🚀 Live Demo & Repository
- **GitHub Repository**: `[To be updated upon repository push]`
- **Live Deployment (Vercel)**: `[To be updated upon deployment]`

---

## 🛠️ Technology Stack
* **Framework**: Next.js 16.2 (App Router)
* **Library**: React 19.2
* **Language**: TypeScript
* **Styling**: CSS Modules (Vanilla CSS) for maximum modularity and style isolation.
* **Icons**: Lucide Icons (`lucide-react`) + custom optimized inline SVGs for brand logos.
* **Fonts**: Google Fonts (`Outfit` for headings, `Inter` for body text) loaded via `next/font`.
* **State & Context**: React Context API for global theme management.

---

## ✨ Features & Implementation Details

1. **Dark & Light Themes**
   - Theme is managed via a React Context (`ThemeContext`) and stored in `localStorage` for cross-session persistence.
   - A CSS variable design system maps HSL colors to custom properties (e.g., `--bg-hsl`, `--primary-hsl`) which seamlessly switch on the `html[data-theme]` attribute.
   - Smooth theme transition effect for colors, backgrounds, and shadows.

2. **Sticky Glassmorphic Navigation**
   - The Navbar is sticky at the top, changing height and opacity on scroll with `backdrop-filter: blur(12px)`.
   - Incorporates a responsive mobile navigation drawer (hamburger menu) and an Intersection Observer to automatically highlight the active section while scrolling.

3. **High-Impact Hero Section**
   - Features a bold tagline with a dynamic linear-gradient clip: **"We Craft Digital Masterpieces"**.
   - Mesh gradient backgrounds animate in the background alongside a subtle overlay grid.
   - Includes key stats (`120+ Completed Projects`, etc.) and a floating interactive glass product card showcasing layout capabilities.

4. **Interactive Services Section**
   - Displays 4 detailed service cards (UI/UX Design, Web Development, Branding, Digital Marketing) with unique Lucide icons.
   - Responsive grid adapts seamlessly from 4 columns down to 1 column on mobile.
   - Hover effects tilt the cards slightly, increase border gradients, and trigger a radial glow effect.

5. **Filtered Portfolio Showcase**
   - Displays a grid of concepts using generated high-quality mockups.
   - Includes client-side filtering (All, Web, UI/UX, Branding) to let users toggle projects dynamically.
   - Images are optimized using `next/image` to prevent layout shifts and boost LCP. Hover overlays reveal project titles, categories, and custom action links.

6. **Validated Contact Form**
   - Interactive input fields with custom floating labels that scale up on focus or text input.
   - Client-side validation for:
     - Name (minimum 2 characters)
     - Email (standard regex match)
     - Message (minimum 10 characters)
   - Simulated async submission states showing a loading spinner, leading to an animated success confirmation screen.

---

## 📦 Getting Started

### Prerequisites
Make sure you have Node.js (version 18 or above) installed.

### Installation
1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd "Next js"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the development server with Turbopack:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production
To generate a fully optimized production build:
```bash
npm run build
```
This builds static pre-rendered pages (SSG) for blistering fast loading speeds.

### Linting Checks
To run ESLint and ensure all code quality criteria are met:
```bash
npm run lint
```

---

## 📐 Directory Structure
```
/
├── public/                 # Static assets (optimized portfolio images)
├── src/
│   ├── app/                # App Router files
│   │   ├── layout.tsx      # Root layout (Google Fonts, ThemeProvider, Metadata API)
│   │   ├── page.tsx        # Single-page containing all sections
│   │   └── globals.css     # Global CSS resets, keyframes & design variables
│   ├── components/         # Modular Section Components
│   │   ├── Navbar/         # Header with links, mobile drawer, & theme toggle
│   │   ├── Hero/           # Tagline, stats, and animated orbitals
│   │   ├── Services/       # Feature grid cards
│   │   ├── Portfolio/      # Project grid with category filtering
│   │   ├── Contact/        # Validated form and details list
│   │   └── Footer/         # Sitemap, copyright, and newsletter
│   └── context/
│       └── ThemeContext.tsx # Context provider for Dark/Light mode
├── next.config.ts          # Turbopack path resolver configuration
├── tsconfig.json           # TypeScript compilation configuration
└── package.json            # Scripts & project dependencies
```
