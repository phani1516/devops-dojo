# Codebase Concerns

**Analysis Date:** 2026-03-27

## Tech Debt

**Lack of Automated Testing:**
- Issue: No unit, integration, or E2E tests in the repository.
- Impact: Refactoring is high-risk. Regressions can only be detected via manual QA.
- Fix approach: Initialize Vitest and add unit tests for `useDojoStore.ts` and curriculum data validation.

**Duplicated Lesson Shell Logic:**
- Issue: Multiple `LessonShell` components (e.g., `src/pages/courses/linux/LessonShell.tsx`, `src/pages/courses/docker/DockerLessonShell.tsx`) share ~80% logic.
- Why: Likely rapid expansion of different courses without a shared base component.
- Impact: Maintenance burden; fixing a UI bug in one course requires manual updates in 8 others.
- Fix approach: Create a universal `ImmersiveShell` component in `src/components/shell/` and refactor courses to use it.

## Security Considerations

**Unauthenticated Content:**
- Risk: Entire curriculum and user progress logic is public.
- Current mitigation: None.
- Recommendations: Add a basic authentication layer (e.g., Firebase, Supabase, or Clerk) to protect user data and restrict access if monetized.

**Local-Only Persistence:**
- Risk: User progress is tied to a single browser's `localStorage`.
- Current mitigation: Zustand `persist` middleware.
- Recommendations: Sync store state to a backend database to allow cross-device progress tracking.

## Performance Bottlenecks

**Large Curriculum Bundle:**
- Problem: All course curricula are imported into `AppRouter.tsx` or data modules, increasing the initial JS bundle size.
- Cause: Static imports of files like `src/data/linuxCurriculum.ts` (64KB).
- Measurement: 7,800+ files in repo; bundle size will grow linearly with content.
- Improvement path: Use dynamic `import()` for curriculum files to lazy-load content only when a user selects a specific course.

## Fragile Areas

**Route Manifest (`AppRouter.tsx`):**
- Why fragile: Every course, module, and landing page is explicitly mapped.
- Common failures: Typo in a path prevents access to a specific lesson; file grows too large to manage.
- Safe modification: Transition to a dynamic routing pattern where course paths are generated from a configuration object.

## Test Coverage Gaps

**Curriculum Data Integrity:**
- What's not tested: `id` collisions in slides, missing `expectedCommand` for challenge slides, invalid `correctIndex` in quizzes.
- Risk: Users encounter broken lessons or impossible challenges.
- Priority: High.
- Difficulty to test: Low (can be verified with simple TS scripts).

---

*Concerns audit: 2026-03-27*
*Update as issues are fixed or new ones discovered*
