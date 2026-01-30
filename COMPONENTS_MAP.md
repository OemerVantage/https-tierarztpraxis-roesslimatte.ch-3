# Components Map & Audit

## 1. Existing Components Audit

| Component | Location | Status | Refactor Needed? | Notes |
|-----------|----------|--------|------------------|-------|
| `Hero` | `src/sections/Hero.tsx` | ⚠️ Inconsistent | **YES** | Uses hardcoded hex values (e.g. `#c9a962`). Extract "Feature Card". |
| `Services` | `src/sections/Services.tsx` | ⚠️ Inconsistent | **YES** | Hardcoded styles. Extract "Service Card". |
| `Navbar` | `src/sections/Navbar.tsx` | ❓ Pending | **YES** | Ensure consistent token usage. |
| `Footer` | `src/sections/Footer.tsx` | ❓ Pending | **YES** | Ensure consistent token usage. |
| `ui/*` | `src/components/ui/*.tsx` | ✅ Ready | NO | Standard Shadcn UI components. |

## 2. Missing Components (To Build for Phase 2)

These must be created to support the new pages (`/kleintiere`, etc.) while maintaining the design system.

| Component | Purpose | Priority |
|-----------|---------|----------|
| **`MainLayout`** | Wrapper for `Navbar` + `Outlet` + `Footer`. | **Critical** |
| **`PageHeader`** | Smaller hero variant for subpages. Needs title & lightweight background. | **Critical** |
| **`Section`** | Wrapper component to enforce `py-12 lg:py-16 px-6` spacing. | High |
| **`ContentBlock`** | "Image Left / Text Right" (and vice versa) pattern. | High |
| **`ServiceCard`** | Reusable version of the card found in `Services.tsx`. | Medium |
| **`TeamGrid`** | Reusable grid for team members (likely needed for `/ueber-uns`). | Medium |
| **`ContactForm`** | Functional form for `/kontakt`. | Medium |

## 3. Implementation Plan (Refactors First)

Before building new pages:

1.  **Install Routing:** Add `react-router-dom` to support multi-page structure.
2.  **Tokenize Existing Sections:** Refactor `Hero.tsx` and `Services.tsx` to use `bg-navy`, `text-gold`, etc.
3.  **Extract Components:** Move the card logic out of `Hero` and `Services` into `src/components/FeatureCard.tsx` and `src/components/ServiceCard.tsx`.
4.  **Create Layout:** Implement `MainLayout` in `src/layouts/MainLayout.tsx`.
