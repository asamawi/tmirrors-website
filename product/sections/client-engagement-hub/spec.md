# Client Engagement Hub Specification

## Overview
The central conversion point for the website. It facilitates direct business inquiries through a professional contact form and provides clear access to location and communication channels.

## User Flows
- **Inquiry:** User fills out "Get a Quote" form -> Form validates -> Submits to backend service -> User receives success confirmation.
- **Direct Contact:** User clicks WhatsApp/Phone buttons -> Opens respective app for immediate communication.
- **Location:** User views map -> Clicks "Get Directions" -> Opens Google Maps.

## UI Requirements
- **Contact Form:**
  - Fields: Name, Company Name, Email, Phone, Project Type (Dropdown: Cinema, Villa, etc.), Message.
  - Validation: Required fields, email format.
  - State: Loading state during submission, Success/Error toasts.
- **Direct Channels Grid:**
  - **WhatsApp:** Green brand button with icon.
  - **Email:** `tmirrors@yahoo.com`
  - **Phone:** `+966-12-2616490`
  - **Location:** "Jeddah - Al Aziziya, Hassan Hadi Business Center".
- **Map Embed:** Full-width or large container showing the precise office location.
- **Social Block:** "Follow us on Instagram" with QR code or link.

## Configuration
- shell: true
