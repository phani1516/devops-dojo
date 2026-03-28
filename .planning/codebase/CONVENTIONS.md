# Coding Conventions

**Analysis Date:** 2026-03-27

## Naming Patterns

**Files:**
- **Components**: PascalCase for React components and their filenames (`DojoSwitcher.tsx`, `LessonShell.tsx`).
- **Data/Logic**: camelCase for constants and utility files (`linuxCurriculum.ts`, `useDojoStore.ts`).
- **Layouts**: PascalCase for layout component files (`WorkspaceLayout.tsx`).

**Functions:**
- **Components**: `export default function ComponentName()` or named exports.
- **Hooks**: `use[Name]` camelCase convention (`useDojoStore`).
- **Handlers**: `handle[Action]` or `on[Action]` camelCase (`onClick`).

**Variables:**
- **General**: camelCase for local variables and properties.
- **Constants**: camelCase preferred for large objects like curriculum data (`linuxCurriculum`), but standard uppercase for simple numeric/string constants.

**Types/Interfaces:**
- **Naming**: PascalCase for interfaces and type aliases (`ModuleData`, `SlideData`).
- **Prefixes**: No `I` prefix for interfaces.

## Code Style

**Formatting:**
- **Framework**: Tailwind CSS heavily utilized for all styling.
- **Indentation**: 2 space indentation (standard for React/Vite projects).
- **Quotes**: Single quotes preferred in TS code; double quotes for HTML/JSX properties.

**Linting/Types:**
- **TypeScript**: Strict typing used for data structures and store state.
- **Validation**: Manual checks and TypeScript inference.

## Import Organization

**Order:**
1. **React core**: `react`, `react-router-dom`, etc.
2. **Third-party libraries**: `lucide-react`, `framer-motion`, `zustand`.
3. **Internal components**: `@/components/...` (relative paths like `../components/...`).
4. **Data & Stores**: `../../data/...`, `../../store/...`.
5. **Types**: Inline or from specific type files.

**Grouping:**
- Blank lines between groups (External vs Internal).
- Alphabetical sorting within groups is generally observed.

## Error Handling

**Patterns:**
- **Navigation**: Catch-all 404 routes in `AppRouter.tsx`.
- **Logic**: Simple boolean checks or optional chaining (`?.`) for nested data access.
- **UI Feedback**: Styled error messages using `text-dojo-error` and `bg-dojo-error/10`.

## Component Design

**Functional Components:**
- Use of `export default function ...` or `export const ... = () => ...`.
- Functional components preferred over class components.
- Hooks (`useState`, `useEffect`, `useNavigate`) for logic.

**Prop Destructuring:**
- Explicit destructuring of props in function signatures.

**Module Exports:**
- Default exports for main Page and Component files.
- Named exports for constants and shared types.

---

*Convention analysis: 2026-03-27*
*Update when patterns change*
