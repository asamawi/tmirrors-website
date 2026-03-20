# Milestone 3: Company Profile & Services

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Foundation) complete

## Goal

Implement the "About Us" and "Services" sections to detail the 40+ year legacy and specific MEP capabilities.

## Overview

This section builds deep trust by validating the company's 40+ year legacy and detailing their technical capabilities. It consists of two main pages: `About Us` (history, vision, values) and `Services` (technical breakdown).

**Key Functionality:**
- **History Timeline:** A visual representation of the journey from 1982 to Today.
- **Vision Statement:** Prominent block quote.
- **Why Choose Us Grid:** 4-card layout reinforcing key values.
- **Services Deep Dive:** A long-scroll page divided into Mechanical, Electrical, Plumbing, and Maintenance pillars.

## Recommended Approach: Test-Driven Development

Before implementing this section, **write tests first** based on the test specifications provided.

See `product-plan/sections/company-profile-services/tests.md` for detailed instructions.

**TDD Workflow:**
1. Read `tests.md` and write failing tests for key user flows.
2. Implement the About and Services components to make tests pass.
3. Refactor while keeping tests green.

## What to Implement

### Components

Copy the section components from `product-plan/sections/company-profile-services/components/`:

- `HistoryTimeline.tsx`
- `VisionSection.tsx`
- `ValuesGrid.tsx`
- `ServicesList.tsx`

### Data Layer

The components expect these data shapes:

- `HistoryEvent` (year, title, description)
- `VisionStatement` (string)
- `ValueProp` (title, description)
- `ServicePillar` (id, title, description, features, image)

You'll need to:
- Create API endpoints or data fetching logic.
- Populate static or dynamic content.

### Callbacks

Wire up these user actions:

- `onGetQuote` (Services): Trigger navigation to `/contact` with pre-filled service context if possible.

### Empty States

Implement UI for when service data is missing (e.g., fallback images).

## Files to Reference

- `product-plan/sections/company-profile-services/README.md` — Feature overview
- `product-plan/sections/company-profile-services/tests.md` — Test instructions
- `product-plan/sections/company-profile-services/components/` — React components
- `product-plan/sections/company-profile-services/types.ts` — TypeScript interfaces
- `product-plan/sections/company-profile-services/sample-data.json` — Sample data

## Done When

- [ ] Tests written for key user flows (success and failure)
- [ ] About Page renders timeline and values
- [ ] Services Page lists all 4 pillars with images
- [ ] "Get a Quote" buttons work
- [ ] Responsive on mobile
