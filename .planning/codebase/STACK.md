# Technology Stack

**Analysis Date:** 2026-03-27

## Languages

**Primary:**
- TypeScript 5.2.2 - Application logic, components, and data definitions.

**Secondary:**
- CSS (Tailwind) - UI styling and design system.
- HTML5 - Application shell.

## Runtime

**Environment:**
- Browser Runtime (Modern browsers required).
- Development: Node.js 20.x+ (Vite dev server).

**Package Manager:**
- npm 11.9.0 (as of current environment).
- Lockfile: `package-lock.json` present.

## Frameworks

**Core:**
- React 18.2.0 - UI framework and component architecture.
- Vite 5.1.4 - Build tool and development server.

**Styling:**
- Tailwind CSS 3.4.1 - Utility-first CSS framework.
- Framer Motion 11.0.8 - Animation engine.

**Build/Dev:**
- TypeScript 5.2.2 - Static type checking.
- PostCSS/Autoprefixer - CSS processing.

## Key Dependencies

**Critical:**
- `react-router-dom` 7.13.1 - Application routing and navigation.
- `zustand` 5.0.11 - State management with persistence.
- `lucide-react` 0.344.0 - Icon set.
- `xterm` 5.3.0 - Terminal emulation for laboratory experiences.

**Infrastructure:**
- `xterm-addon-fit` 0.8.0 - Responsive terminal sizing.

## Configuration

**Environment:**
- No server-side environment variables detected in root.
- Client-side configuration handled via Vite environment if needed.

**Build:**
- `vite.config.ts` - Vite bundler configuration.
- `tailwind.config.js` - Custom theme and design system (Dojo theme).
- `tsconfig.json` - TypeScript compiler options.

## Platform Requirements

**Development:**
- Any platform with Node.js support (Windows/macOS/Linux).
- `npm install` required to bootstrap dependencies.

**Production:**
- Static site hosting (Vite build output).
- Can be deployed to Vercel, Netlify, or AWS S3/CloudFront.

---

*Stack analysis: 2026-03-27*
*Update after major dependency changes*
