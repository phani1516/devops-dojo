# Architecture

**Analysis Date:** 2026-03-27

## Pattern Overview

**Overall:** Component-Based React Single Page Application (SPA).

**Key Characteristics:**
- **Layout-Driven Routing**: Distinct visual environments (`Hub` vs `Workspace`) controlled by layout wrappers.
- **Atomic State**: Global state management via Zustand for progress and UI status.
- **Static Curriculum**: Course content defined as structured TypeScript objects, not fetched from an API.
- **Immersive Simulations**: Individual course shells providing specialized UI for different DevOps tools.

## Layers

**Routing Layer:**
- Purpose: Map URLs to page components and wrap them in appropriate layouts.
- Contains: `AppRouter.tsx`, Route definitions.
- Location: `src/routes/`
- Depends on: Pages, Layouts.
- Used by: `src/main.tsx` (Entry point).

**Layout Layer:**
- Purpose: Provide shared UI structure, ambient backgrounds, and cross-cutting navigation.
- Contains: `HubLayout.tsx`, `WorkspaceLayout.tsx`.
- Location: `src/components/layout/`
- Depends on: Navigation components.
- Used by: Routing Layer.

**Page Layer:**
- Purpose: Orchestrate specific views (Home, Course Landing, Lesson Shells).
- Contains: `Home.tsx`, `LessonShell.tsx`, `ModuleMap.tsx`.
- Location: `src/pages/`
- Depends on: Domain components, Data, Store.
- Used by: Routing Layer.

**Component Layer:**
- Purpose: Reusable UI elements and domain-specific building blocks.
- Contains: `DojoSwitcher`, `CourseSidebar`, custom buttons, cards.
- Location: `src/components/` (subdivided into `navigation`, `ui`, `feedback`, etc.)
- Depends on: Libraries (Lucide, Framer Motion).
- Used by: Page Layer, Layout Layer.

**State/Data Layer:**
- Purpose: Single source of truth for user progress and static course content.
- Contains: `useDojoStore.ts`, curriculum definitions (`linuxCurriculum.ts`, etc.).
- Location: `src/store/`, `src/data/`
- Depends on: Zustand (for store).
- Used by: Page Layer, Component Layer.

## Data Flow

**Curriculum Loading & Progress Tracking:**

1. User navigates to a course module (e.g., `/foundations/linux/module/1/slide/0`).
2. `AppRouter` matches the path and renders `LessonShell`.
3. `LessonShell` identifies the module/slide from URL parameters.
4. `LessonShell` reads content from the static `linuxCurriculum` data object.
5. User performs an action (e.g., clicking 'Next' or completing a challenge).
6. Page component calls `markModuleComplete` or `addXp` from `useDojoStore`.
7. `useDojoStore` updates the state and persists it to `localStorage` via middleware.
8. UI updates reactionarily to the state change (e.g., updating the streak counter or XP bar).

**State Management:**
- **Store**: `useDojoStore` (Zustand).
- **Persistence**: `localStorage` (via `dojo-storage` key).
- **Scope**: User stats, completed modules, and UI toggle states (sidebar open/closed).

## Key Abstractions

**Lesson Shell:**
- Purpose: The "engine" that renders course slides and handles learner interactions.
- Examples: `src/pages/courses/linux/LessonShell.tsx`, `src/pages/courses/docker/DockerLessonShell.tsx`.
- Pattern: Shell Pattern (Template layout for dynamic content injection).

**Curriculum Object:**
- Purpose: Standardized data structure for defining courses, modules, and steps.
- Examples: `ModuleData`, `SlideData` interfaces in `src/data/linuxCurriculum.ts`.
- Pattern: Schema-driven content.

## Entry Points

**Root Entry:**
- Location: `src/main.tsx`
- Triggers: Browser page load.
- Responsibilities: Mount the React app to `#root`, inject global CSS, and initialize the router.

**App Switcher:**
- Location: `src/components/navigation/DojoSwitcher.tsx`
- Triggers: User interaction with the "Grip" icon.
- Responsibilities: Provide global "Jump To" navigation across the different dojo environments.

## Error Handling

**Strategy:**
- **Navigation Errors**: 404 catch-all route in `AppRouter.tsx` displaying a `dojo-error` styled message.
- **Component Errors**: Standard React error boundaries (where implemented).
- **Content Gaps**: Placeholder messages for missing or invalid module IDs.

## Cross-Cutting Concerns

**Styling & Theming:**
- **Framework**: Tailwind CSS.
- **Theme**: Centralized in `tailwind.config.js` using the `dojo` color namespace.
- **Animations**: `framer-motion` used for transitions between slides and layout shifts.

**Typography:**
- **Sans-Serif**: `Inter` (UI).
- **Monospace**: `Fira Code` (Code blocks, command inputs).

---

*Architecture analysis: 2026-03-27*
*Update when major patterns change*
