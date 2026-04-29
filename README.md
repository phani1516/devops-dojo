# DevOps Dojo

> **A premium, browser-native learning platform for mastering the DevOps stack.**
> No installations. No local environments. Just immersive, hands-on practice.

[![React 18](https://img.shields.io/badge/React-18.2-61dafb?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.1-646cff?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06b6d4?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-22e67a)](LICENSE)

---

## Overview

DevOps Dojo is an interactive, gamified curriculum platform that takes a beginner from raw command-line basics through production-grade orchestration and CI/CD. The entire experience runs in the browser — every terminal, every cluster, every pipeline is simulated client-side, so a learner can practice realistic workflows on day one without provisioning anything.

The platform ships with six progressive learning paths totalling **70+ modules** of guided lessons, hands-on terminal challenges, and end-of-module quizzes.

---

## Core Features

| Feature | Description |
|---|---|
| **Sequential module unlocks** | Each course gates content behind progression. Complete a module to unlock the next; in-progress and completed state persists across sessions. |
| **Simulated terminal** | A client-side shell mock validates commands against expected input, supports `clear`, `cd`, `ls`, `pwd`, `cat`, `sudo`, etc., and triggers progression on success. |
| **6 full curriculum paths** | Linux SysOps, Git, Docker, Kubernetes, GitHub Actions, Jenkins — each with its own theme, sidebar, and workspace. |
| **Adaptive workspace factory** | A single `<WorkspaceFactory>` component swaps between terminal, Docker, Kubernetes, and Jenkins-shaped environments per course. |
| **Slide system** | 6 slide types (`intro`, `learn`, `challenge`, `recap`, `reward`, `custom`) with hint logic, syntax widgets, examples, and "common mistakes" callouts. |
| **XP, levels, and streaks** | Persistent player profile with XP-driven leveling, streak tracking, and per-module completion badges. |
| **Responsive immersive shell** | Mobile slide-in sidebar, desktop split-pane, sticky lesson topbar, and a global "Dojo Switcher" app launcher. |
| **Lazy-loaded routes** | Each course/page is its own JS chunk — initial load ships only the dashboard. |
| **Persistent state** | Zustand + `localStorage` persistence — your progress survives reloads. |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 + TypeScript 5 |
| **Build** | Vite 5 |
| **Routing** | React Router 7 (`BrowserRouter` + nested layouts) |
| **State** | Zustand 5 with `persist` middleware |
| **Styling** | Tailwind CSS 3 with a custom `dojo-*` design system |
| **Animation** | Framer Motion 11 |
| **Icons** | Lucide React |
| **Terminal** | xterm.js (available) + custom React-driven shell mock |

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+ (or pnpm / yarn)

### Setup

```bash
# Clone
git clone https://github.com/your-org/devops-dojo.git
cd devops-dojo

# Install
npm install

# Run dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```
src/
├── main.tsx                      # React root entry
├── index.css                     # Tailwind layers + custom utilities
├── routes/
│   └── AppRouter.tsx             # React Router setup with lazy-loaded routes
├── store/
│   └── useDojoStore.ts           # Zustand store: profile, XP, course progress
├── components/
│   ├── layout/
│   │   ├── HubLayout.tsx         # Dashboard wrapper (GlobalNav + grid bg)
│   │   ├── WorkspaceLayout.tsx   # Lesson wrapper (DojoSwitcher + ambient bg)
│   │   └── TeachingPane.tsx      # Renders all 6 slide types
│   ├── navigation/
│   │   ├── GlobalNav.tsx         # Hub top navigation
│   │   ├── DojoSwitcher.tsx      # Floating app launcher
│   │   ├── LessonTopBar.tsx      # Per-lesson breadcrumb / progress / Next
│   │   ├── CourseSidebar.tsx     # Linux course module list
│   │   ├── GitSidebar.tsx        # Git course
│   │   ├── DockerSidebar.tsx     # Docker
│   │   ├── KubernetesSidebar.tsx # Kubernetes
│   │   ├── GitHubActionsSidebar.tsx
│   │   └── JenkinsSidebar.tsx
│   └── workspace/
│       ├── WorkspaceFactory.tsx  # Mode dispatcher
│       ├── TerminalWorkspace.tsx # CLI simulator
│       ├── GitWorkspace.tsx
│       ├── DockerWorkspace.tsx
│       ├── KubernetesWorkspace.tsx
│       ├── GitHubActionsWorkspace.tsx
│       └── JenkinsWorkspace.tsx
├── data/
│   ├── linuxCurriculum.ts        # 17 modules
│   ├── gitCurriculum.ts          # 10 modules
│   ├── dockerCurriculum.ts       # 16 modules
│   ├── kubernetesCurriculum.ts   # 16 modules
│   ├── githubActionsCurriculum.ts
│   └── jenkinsCurriculum.ts
└── pages/
    ├── platform/
    │   ├── Home.tsx              # Dashboard
    │   ├── Labs.tsx
    │   ├── AudioLessons.tsx
    │   ├── Community.tsx
    │   └── Account.tsx
    └── courses/
        ├── linux/                # Landing, ModuleMap, LessonShell, Quiz, Challenge, Progress
        ├── git/
        ├── docker/
        ├── kubernetes/
        ├── github-actions/
        └── jenkins/
```

---

## Architecture

### Layout Composition

Every page lives under one of two layout components:

```
<BrowserRouter>
  ├── <HubLayout>                  ← Dashboard, Labs, Audio, Community, Account
  │     └── <GlobalNav> + <Outlet>
  └── <WorkspaceLayout>            ← All course pages (Landings, Maps, Lessons)
        └── <DojoSwitcher> + <Outlet>
```

Lesson pages compose three more components inside `WorkspaceLayout`:

```
<LessonShell>                      ← Per-course (LessonShell, GitLessonShell, DockerLessonShell, …)
  ├── <CourseSidebar>              ← Module list with lock/complete state
  ├── <LessonTopBar>               ← Breadcrumb, XP, progress, Next button
  ├── <WorkspaceFactory>           ← Terminal / Docker / K8s / Jenkins area
  └── <TeachingPane>               ← Slide content
```

### State Management

A single Zustand store (`useDojoStore`) drives all global state, persisted to `localStorage`:

```ts
{
  userProfile:    { xp, level, streak, lastActive },
  courseProgress: {
    linux:           { unlockedModules, completedModules },
    git:             { unlockedModules, completedModules },
    docker:          { unlockedModules, completedModules },
    kubernetes:      { unlockedModules, completedModules },
    'github-actions':{ unlockedModules, completedModules },
    jenkins:         { unlockedModules, completedModules },
  },
  isSidebarOpen,
  // …actions
  addXp, completeModule, unlockModule, isModuleUnlocked, isModuleCompleted,
  resetCourse, setSidebarOpen,
}
```

### Module Unlock Flow

1. Every course starts with **only Module 1 unlocked** (`unlockedModules: [1]`).
2. When a learner reaches the last slide of a module and clicks **Next**, the lesson shell calls:
   ```ts
   completeModule('linux', 1);   // marks current module complete
   unlockModule('linux', 2);     // unlocks the next curriculum module
   ```
3. Both the **module map** and the **course sidebar** subscribe to `courseProgress[course]` and re-render the lock/complete state instantly.
4. State is persisted to `localStorage` under the key `dojo-storage`, so progress survives reloads.
5. To reset progress, call `useDojoStore.getState().resetCourse('linux')` or simply clear browser storage.

This pattern works identically across all six courses, including those with non-sequential module IDs (e.g. Docker uses 1, 2, 3, 5, 16) — the lesson shell looks up the next entry in the curriculum array rather than blindly adding 1.

### Routes

| Route | Page |
|---|---|
| `/` | Dashboard |
| `/labs` · `/audio` · `/community` · `/account` | Platform pages |
| `/foundations/linux` · `/foundations/linux/map` | Linux landing & map |
| `/foundations/linux/module/:moduleId/slide/:slideIndex` | Linux lesson |
| `/foundations/linux/challenge/:id` · `/quiz/:id` · `/progress` | Linux extras |
| `/foundations/git/*` | Git course |
| `/containers/docker/*` | Docker course |
| `/orchestration/kubernetes/*` | Kubernetes course |
| `/cicd/github-actions/*` | GitHub Actions course |
| `/cicd/jenkins/*` | Jenkins course |

### Design System

A custom Tailwind theme defines all colour tokens (see `tailwind.config.js`):

| Token | Hex | Use |
|---|---|---|
| `dojo-bg-primary` | `#0B1020` | Page background |
| `dojo-bg-secondary` | `#111827` | Mobile sidebar |
| `dojo-surface` | `#162033` | Cards, sidebar |
| `dojo-surface-elevated` | `#1B2940` | Hover, raised cards |
| `dojo-neon-emerald` | `#22E67A` | Primary accent, success |
| `dojo-neon-glow` | `#3CFF95` | Hover/glow variant |
| `dojo-neon-cyan` | `#29C7FF` | Secondary accent |
| `dojo-text-primary` | `#EAF2FF` | Body text |
| `dojo-text-secondary` | `#9FB3C8` | Muted text |
| `dojo-warning` | `#F5B942` | Warnings, "Mission" badges |
| `dojo-error` | `#FF6B6B` | Errors |
| `dojo-divider` | `rgba(120,180,160,0.18)` | Borders, separators |

Component utilities (`.glass-panel`, `.glass-panel-elevated`) provide a frosted-glass look used by cards, panels, and overlays.

---

## Performance

- **Initial bundle**: 334 kB raw, **107 kB gzipped** (`index.js`)
- **Course chunks**: each course landing/map/lesson lazy-loads as a separate chunk (5–55 kB)
- **No moment.js, no lodash** — date/utility code uses native APIs
- **Tailwind JIT** purges all unused styles in production
- **No render-blocking fonts** — system stack fallback (`Inter`, `system-ui`)

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR on port 5173 |
| `npm run build` | TypeScript check + production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint (if configured) |

---

## Browser Support

DevOps Dojo targets evergreen browsers:

- Chrome / Edge / Firefox 100+
- Safari 15+

The terminal simulator depends on `pointer-events`, `ResizeObserver`, and modern flexbox.

---

## Roadmap

- [ ] Real-time WebSocket-backed terminals (replacing the client mock)
- [ ] Helm Charts and Azure DevOps courses
- [ ] Interactive Labs sandbox for unstructured practice
- [ ] Audio-narrated lessons (component already scaffolded)
- [ ] Operator Syndicate community forum
- [ ] Multi-language curriculum

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

```bash
# Fork + branch
git checkout -b feature/my-improvement

# Stay typed
npm run build  # must pass

# Open a PR with a clear description and screenshots for any UI changes
```

Please follow the existing patterns:
- Each course has its own `Sidebar`, `LessonShell`, `Landing`, and `ModuleMap`.
- Module progression must flow through `useDojoStore` (`completeModule` + `unlockModule`).
- Tailwind tokens (`dojo-*`) are preferred over arbitrary hex values.

---

## License

MIT © DevOps Dojo contributors
