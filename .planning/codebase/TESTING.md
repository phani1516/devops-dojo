# Testing Patterns

**Analysis Date:** 2026-03-27

## Test Framework

**Runner:**
- **None Currently Configured**: No automated test runner (Vitest, Jest, etc.) detected in `package.json`.

**Assertion Library:**
- **None**: No assertion library currently in use.

**Run Commands:**
- N/A (No `npm test` script defined).

## Current Verification Strategy

**Manual Verification:**
- **Primary Method**: Visual verification through `npm run dev` and interactive testing of the UI.
- **Dojo Terminal**: Handled via `xterm.js`; verification involves checking command inputs against `expectedCommand` and `successOutput` defined in curriculum data.
- **State Persistence**: Verified by reloading the browser and checking if XP, levels, and completed modules persist (localStorage).

## Test File Organization

**Location:**
- No dedicated test directory or collocated `*.test.ts` files found in the source tree.

## Future Testing Goals

**Infrastructure:**
- **Unit Testing**: Implement Vitest for testing curriculum data integrity and `useDojoStore` logic.
- **Component Testing**: React Testing Library for verifying lesson shell transitions and progress tracking.
- **E2E Testing**: Playwright for verifying full course-through flows and persistent state across reloads.

**Data Validation:**
- Automation to verify all `Curriculum` objects follow the required schema and have valid `id` sequences.

---

*Testing analysis: 2026-03-27*
*Update when test infrastructure is implemented*
