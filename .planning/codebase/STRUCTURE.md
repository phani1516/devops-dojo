# Directory Structure

**Analysis Date:** 2026-03-27

## Root Directory

The project is a Vite-based React application with a standard frontend tree.

- `.agent/` - GSD system files and skills (Meta-repository configuration).
- `.planning/` - Codebase documentation and project plans.
- `src/` - Primary application source code.
- `public/` - Static assets (favicon, logos).
- `index.html` - Application entry point shell.
- `package.json` - Node dependencies and scripts.
- `tailwind.config.js` - CSS theme and framework configuration.
- `tsconfig.json` - TypeScript compiler settings.
- `vite.config.ts` - Build and dev server configuration.

## Source Tree (`src/`)

Conceptual and physical layout of the React codebase.

- `Build/` - Built-in build-related logic or artifacts.
- `components/` - Shared UI building blocks.
    - `layout/` - Wrapper components for routing (Hub, Workspace).
    - `navigation/` - Global and course-specific navigation (DojoSwitcher, Sidebars).
    - `shell/` - Components for the slide-based lesson interface.
    - `workspace/` - Domain-specific UI for different DevOps simulations.
- `data/` - Static curriculum definitions and content objects.
    - `linuxCurriculum.ts` - Foundations course content.
    - `dockerCurriculum.ts` - Container course content.
    - `terraformCurriculum.ts` - Infrastructure course content.
    - ... (additional curriculum files for each tool)
- `pages/` - View-level components mapped to routes.
    - `platform/` - Hub experience pages (Home, Account, Community).
    - `courses/` - Specialized course environments.
        - `linux/` - Foundations course pages.
        - `docker/` - Container course pages.
        - `terraform/` - Infrastructure course pages.
        - ... (subfolders for each supported DevOps tool)
- `routes/` - Navigation logic and path orchestration.
    - `AppRouter.tsx` - Central route manifest and layout mapping.
- `store/` - Global state management.
    - `useDojoStore.ts` - Zustand core store for user progress and UI state.
- `index.css` - Global styles and Tailwind directives.
- `main.tsx` - App mounting and initialization code.

## Key Files & Locations

- **Entry Point**: `src/main.tsx`
- **Global Store**: `src/store/useDojoStore.ts`
- **Route Manifest**: `src/routes/AppRouter.tsx`
- **Design Tokens**: `tailwind.config.js`
- **Curriculum Data**: `src/data/*.ts`

## Naming Conventions

- **Components**: PascalCase for files and direct exports (`GlobalNav.tsx`).
- **Styles**: Tailwind utility classes preferred over separate CSS files.
- **Data**: camelCase for constants and curriculum variables (`linuxCurriculum`).
- **Stores**: `use[StoreName]` naming convention for hooks.

---

*Structure analysis: 2026-03-27*
*Update when major reorganization occurs*
