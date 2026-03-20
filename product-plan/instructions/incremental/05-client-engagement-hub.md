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
