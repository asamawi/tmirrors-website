# Triple Mirrors Corporate Website — Product Handoff Package

This package contains everything needed to implement the Triple Mirrors Corporate Website from scratch or integrate it into an existing project.

## 📦 What's Included

- **Complete UI Components** — Fully styled React components ready to use
- **TypeScript Type Definitions** — Comprehensive interfaces for all data models
- **Sample Data** — JSON files with realistic example data
- **Implementation Instructions** — Step-by-step guides for incremental or one-shot implementation
- **Design System Tokens** — Colors, typography, and spacing specifications
- **Test Specifications** — TDD-focused test-writing instructions for each section

## 🚀 Quick Start

### Option 1: One-Shot Implementation

If you want to build the entire website in one go:

1. Read `product-overview.md` to understand the product vision
2. Follow `instructions/one-shot-instructions.md` for complete implementation
3. Reference component files in `sections/` and `shell/` as needed

### Option 2: Incremental Implementation (Recommended)

Build the website milestone by milestone:

1. Read `product-overview.md` for context
2. Start with `instructions/incremental/01-foundation.md`
3. Continue with each numbered milestone file in order
4. Each milestone is self-contained and can be completed independently

## 📁 Directory Structure

```
product-plan/
├── README.md                          # This file
├── product-overview.md                # Product summary and vision
│
├── instructions/                      # Implementation guides
│   ├── one-shot-instructions.md       # Complete implementation guide
│   └── incremental/                   # Milestone-by-milestone guides
│       ├── 01-foundation.md
│       ├── 02-brand-foundation-homepage.md
│       ├── 03-company-profile-services.md
│       ├── 04-project-portfolio-engine.md
│       └── 05-client-engagement-hub.md
│
├── design-system/                     # Design tokens (to be generated)
│   ├── tokens.css
│   ├── tailwind-colors.md
│   └── fonts.md
│
├── data-model/                        # Data model (to be generated)
│   ├── README.md
│   ├── types.ts
│   └── sample-data.json
│
├── shell/                             # Application shell components
│   ├── README.md
│   └── components/
│       ├── AppShell.tsx
│       ├── MainNav.tsx
│       ├── UserMenu.tsx
│       └── types.ts
│
└── sections/                          # Section-specific components
    ├── brand-foundation-homepage/
    │   ├── components/
    │   │   ├── HeroSection.tsx
    │   │   ├── StatsStrip.tsx
    │   │   ├── ServicesPreview.tsx
    │   │   ├── FeaturedProjects.tsx
    │   │   └── ClientTicker.tsx
    │   ├── types.ts
    │   └── sample-data.json
    │
    ├── company-profile-services/
    │   ├── components/
    │   │   ├── HistoryTimeline.tsx
    │   │   ├── VisionSection.tsx
    │   │   ├── ValuesGrid.tsx
    │   │   └── ServicesList.tsx
    │   ├── types.ts
    │   └── sample-data.json
    │
    ├── project-portfolio-engine/
    │   ├── components/
    │   │   ├── ProjectGrid.tsx
    │   │   ├── ProjectCard.tsx
    │   │   └── ProjectDetail.tsx
    │   ├── types.ts
    │   └── sample-data.json
    │
    └── client-engagement-hub/
        ├── components/
        │   ├── ContactForm.tsx
        │   ├── ContactChannels.tsx
        │   └── LocationMap.tsx
        ├── types.ts
        └── sample-data.json
```

## 🎨 Design System

**Colors:**
- Primary: Amber (`amber-500`)
- Secondary: Zinc (`zinc-900`)
- Neutral: Slate

**Typography:**
- Heading: Outfit (Google Font)
- Body: Inter (Google Font)
- Mono: JetBrains Mono

## 🧩 Component Integration

All components are **props-based** and designed to be integrated into your existing architecture:

1. **Copy components** from `sections/` and `shell/` to your project
2. **Wire up callbacks** (e.g., `onNavigate`, `onSubmit`) to your routing and API
3. **Replace sample data** with real data from your backend
4. **Implement business logic** for form submissions, authentication, etc.

## ✅ What You Need to Build

The components handle all UI/UX. You need to implement:

- **Backend API endpoints** for data fetching and form submissions
- **Database schema** based on the data model
- **Authentication/authorization** (if needed)
- **State management** for your chosen framework
- **Routing** integration with your router

## 📝 Implementation Notes

- **DO NOT** redesign or restyle components — use them as-is
- **DO** implement proper error handling and loading states
- **DO** add empty states for first-time users or empty data
- **DO** follow the TDD approach using the test specifications
- **DO** ensure responsive behavior on all screen sizes

## 🧪 Test-Driven Development

Each section includes a `tests.md` file with specifications for writing tests before implementation. This ensures:

- Correct component behavior
- Proper error handling
- Edge case coverage
- Regression prevention

## 🔗 Key Routes

- `/` — Homepage
- `/about` — Company Profile
- `/services` — Services Listing
- `/projects` — Project Gallery
- `/projects/:id` — Project Detail
- `/contact` — Contact/Inquiry Form

## 📞 Support

For questions or clarifications about this handoff package, refer to:

- `product-overview.md` for product vision
- Individual section `README.md` files for feature details
- `types.ts` files for data structure definitions

## 🎯 Success Criteria

Your implementation is complete when:

- [ ] All routes are accessible and functional
- [ ] Components render with real data from your backend
- [ ] Forms submit successfully to your API
- [ ] Navigation works correctly throughout the site
- [ ] Site is responsive on mobile, tablet, and desktop
- [ ] All tests pass (if following TDD approach)

---

**Built with ❤️ for Triple Mirrors Contracting Co.**
