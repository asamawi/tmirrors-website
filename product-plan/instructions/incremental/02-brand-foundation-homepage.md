# Milestone 2: Brand Foundation & Homepage

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Foundation) complete

## Goal

Implement the Brand Foundation & Homepage — the high-impact landing page that establishes Triple Mirrors as a premium, established MEP contractor.

## Overview

A professional, high-end "Top Navigation" shell designed for the Triple Mirrors Corportate Website. It features a transparent-to-solid sticky header that overlays the hero section, reinforcing the premium "Golden/Black" aesthetic.

**Key Functionality:**
- **Hero Section:** Dynamic entry with tagline "MEP Solutions... Since 1982".
- **Stats Strip:** Highlights key metrics like "40+ Years Experience".
- **Services Overview:** 3-column grid showing Mechanical, Electrical, and Plumbing capabilities.
- **Featured Projects:** Preview grid of high-profile projects.
- **Client Ticker:** Infinite scrolling carousel of partner logos.
- **Pre-Footer CTA:** Prompts user to "Get a Quote".

## Recommended Approach: Test-Driven Development

Before implementing this section, **write tests first** based on the test specifications provided.

See `product-plan/sections/brand-foundation-homepage/tests.md` for detailed instructions.

**TDD Workflow:**
1. Read `tests.md` and write failing tests for key user flows.
2. Implement the homepage components to make tests pass.
3. Refactor while keeping tests green.

## What to Implement

### Components

Copy the section components from `product-plan/sections/brand-foundation-homepage/components/`:

- `HeroSection.tsx`
- `StatsStrip.tsx`
- `ServicesPreview.tsx`
- `FeaturedProjects.tsx`
- `ClientTicker.tsx`

### Data Layer

The components expect these data shapes:

- `HeroContent` (title, highlight, subtitle, actions)
- `StatItem` (label, value)
- `ServiceSummary` (id, title, icon, description)
- `FeaturedProject` (id, title, location, image)
- `ClientLogo` (name, logo)

You'll need to:
- Create API endpoints or data fetching logic to populate these components.
- Connect real data from your CMS or database.

### Callbacks

Wire up these user actions:

- `onPrimaryClick` (Hero): Navigate to "Projects" or "Contact".
- `onSecondaryClick` (Hero): Navigate to "About".
- `onServiceClick`: Navigate to `/services`.
- `onProjectClick`: Navigate to `/projects/:id`.
- `onViewAllClick`: Navigate to `/projects`.

### Empty States

Implement UI for when data is loading or unavailable (e.g., skeletons for featured projects).

## Files to Reference

- `product-plan/sections/brand-foundation-homepage/README.md` — Feature overview
- `product-plan/sections/brand-foundation-homepage/tests.md` — Test instructions
- `product-plan/sections/brand-foundation-homepage/components/` — React components
- `product-plan/sections/brand-foundation-homepage/types.ts` — TypeScript interfaces
- `product-plan/sections/brand-foundation-homepage/sample-data.json` — Sample data

## Done When

- [ ] Tests written for key user flows
- [ ] Homepage renders with all sections
- [ ] Navigation links (CTAs) work correctly
- [ ] Data is fetched from backend/CMS
- [ ] Responsive on mobile
