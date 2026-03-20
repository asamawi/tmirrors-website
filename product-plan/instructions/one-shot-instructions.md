# Triple Mirrors Corporate Website — Complete Implementation Instructions

---

## About These Instructions

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Data model definitions (TypeScript types and sample data)
- UI/UX specifications (user flows, requirements, screenshots)
- Design system tokens (colors, typography, spacing)
- Test-writing instructions for each section (for TDD approach)

**What you need to build:**
- Backend API endpoints and database schema
- Authentication and authorization
- Data fetching and state management
- Business logic and validation
- Integration of the provided UI components with real data

**Important guidelines:**
- **DO NOT** redesign or restyle the provided components — use them as-is
- **DO** wire up the callback props to your routing and API calls
- **DO** replace sample data with real data from your backend
- **DO** implement proper error handling and loading states
- **DO** implement empty states when no records exist (first-time users, after deletions)
- **DO** use test-driven development — write tests first using `tests.md` instructions
- The components are props-based and ready to integrate — focus on the backend and data layer

---

# Milestone 1: Foundation

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

## Goal

Set up the foundational elements: design tokens, data model types, routing structure, and application shell.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup

**Brand Colors:**
- Primary: Amber (`amber-500`)
- Secondary: Zinc (`zinc-900`)
- Neutral: Slate

**Typography:**
- Heading: Outfit (Google Font)
- Body: Inter (Google Font)
- Mono: JetBrains Mono

### 2. Data Model Types

Create TypeScript interfaces for your core entities:

- See `product-plan/data-model/types.ts` for interface definitions
- See `product-plan/data-model/README.md` for entity relationships

Core Entities:
- Project
- Service
- Client
- Inquiry

### 3. Routing Structure

Create placeholder routes for each section:

- `/` (Home)
- `/about` (Company Profile)
- `/services` (Services Listing)
- `/projects` (Project Grid)
- `/projects/:id` (Project Detail)
- `/contact` (Contact/Inquiry)

### 4. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper
- `MainNav.tsx` — Top navigation component
- `UserMenu.tsx` — User menu (if applicable for client login)

**Wire Up Navigation:**

Connect navigation to your routing system:
- Home -> `/`
- About -> `/about`
- Services -> `/services`
- Projects -> `/projects`
- Contact -> `/contact`

**Responsiveness:**
Ensure the shell adapts cleanly to mobile viewports (hamburger menu).

## Files to Reference

- `product-plan/design-system/` — Design tokens
- `product-plan/data-model/` — Type definitions
- `product-plan/shell/README.md` — Shell design intent
- `product-plan/shell/components/` — Shell React components

## Done When

- [ ] Design tokens are configured (Tailwind/CSS)
- [ ] Data model types are defined globally
- [ ] Routes exist for all sections
- [ ] Shell renders with correct navigation links
- [ ] Shell is responsive on mobile

---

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

---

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

---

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

---

# Milestone 5: Client Engagement Hub

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Foundation) complete

## Goal

Develop the contact infrastructure including location maps, inquiry forms, and direct WhatsApp integration.

## Overview

The central conversion point for the website. It facilitates direct business inquiries through a professional contact form and provides clear access to location and communication channels.

**Key Functionality:**
- **Inquiry:** User submits a project interest form.
- **Direct Contact:** Buttons for WhatsApp, Email, Phone.
- **Location:** Google Map integration for office location.

## Recommended Approach: Test-Driven Development

Before implementing this section, **write tests first** based on the test specifications provided.

See `product-plan/sections/client-engagement-hub/tests.md` for detailed instructions.

**TDD Workflow:**
1. Read `tests.md` and write failing tests for form submission and validation.
2. Implement the contact form and channels components to make tests pass.
3. Refactor while keeping tests green.

## What to Implement

### Components

Copy the section components from `product-plan/sections/client-engagement-hub/components/`:

- `ContactForm.tsx`
- `ContactChannels.tsx`
- `LocationMap.tsx`

### Data Layer

The components expect these data shapes:

- `ContactChannel` (icon, label, action)
- `InquiryFormState` (data submission: name, email, project type, message)
- `projectTypes` (enum)

You'll need to:
- Create an API endpoint to handle form submissions (e.g., send email, store in DB).
- Populate the `channels` list from config.

### Callbacks

Wire up these user actions:

- `onSubmit` (Form): Call your API endpoint.
- `channels` actions: Ensure correct links (mailto:, tel:, https://wa.me/...).

### Empty States

Implement loading/success/error states for the form submission.

## Files to Reference

- `product-plan/sections/client-engagement-hub/README.md` — Feature overview
- `product-plan/sections/client-engagement-hub/tests.md` — Test instructions
- `product-plan/sections/client-engagement-hub/components/` — React components
- `product-plan/sections/client-engagement-hub/types.ts` — TypeScript interfaces
- `product-plan/sections/client-engagement-hub/sample-data.json` — Sample data

## Done When

- [ ] Tests written for form submission/validation
- [ ] Contact Form validates fields
- [ ] Submitting sends data to backend
- [ ] Success/Error messages display
- [ ] Direct contact buttons work
- [ ] Map renders correctly
- [ ] Responsive on mobile
