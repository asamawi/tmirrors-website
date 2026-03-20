# Milestone 4: Project Portfolio Engine

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Foundation) complete

## Goal

Create a dynamic, filterable gallery system that serves as the core proof of capability. It showcases complex projects link cinemas and hospitals.

## Overview

A filterable, grid-based "Project Portfolio" with categories (Cinemas, Business Centers, Residential) to display past work like MUVI Cinemas and Zahran Business Center.

**Key Functionality:**
- **Main Gallery:** Filterable grid with categories like "Cinemas", "Business Centers", "Residential", "Restaurants".
- **Project Cards:** High-quality thumbnails with hover effects.
- **Deep Dive:** Clicking a project opens a detailed view with specs (Duration, Scope) and a photo carousel.
- **Related Projects:** Suggests other relevant work.

## Recommended Approach: Test-Driven Development

Before implementing this section, **write tests first** based on the test specifications provided.

See `product-plan/sections/project-portfolio-engine/tests.md` for detailed instructions.

**TDD Workflow:**
1. Read `tests.md` and write failing tests for filtering, navigation, and detail view.
2. Implement the project grid and detail components to make tests pass.
3. Refactor while keeping tests green.

## What to Implement

### Components

Copy the section components from `product-plan/sections/project-portfolio-engine/components/`:

- `ProjectGrid.tsx`
- `ProjectCard.tsx`
- `ProjectDetail.tsx`

### Data Layer

The components expect these data shapes:

- `Project` (id, title, category, images, etc.)
- `filters` (array of category strings)

You'll need to:
- Create API endpoints to fetch projects (potentially with pagination/filtering params).
- Connect real project data (images, descriptions) from your CMS.

### Callbacks

Wire up these user actions:

- `onCategoryChange` (Grid): Update filtered list.
- `onProjectClick` (Card): Navigate to `/projects/:id`.
- `onClose` (Detail): Return to `/projects`.

### Empty States

Implement UI for when:
- No projects match the selected filter.
- No projects are found (e.g., initial load error).

## Files to Reference

- `product-plan/sections/project-portfolio-engine/README.md` — Feature overview
- `product-plan/sections/project-portfolio-engine/tests.md` — Test instructions
- `product-plan/sections/project-portfolio-engine/components/` — React components
- `product-plan/sections/project-portfolio-engine/types.ts` — TypeScript interfaces
- `product-plan/sections/project-portfolio-engine/sample-data.json` — Sample data

## Done When

- [ ] Tests written for filtering and navigation
- [ ] Project Grid renders with categories
- [ ] Filtering updates the list
- [ ] Clicking a project opens the detail view
- [ ] Detail view shows correct data and images
- [ ] Responsive on mobile
