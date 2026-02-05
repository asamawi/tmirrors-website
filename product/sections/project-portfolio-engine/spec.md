# Project Portfolio Engine Specification

## Overview
A dynamic, filterable gallery system that serves as the core proof of capability. It showcases complex projects like cinemas and hospitals with detailed case studies.

## User Flows
- **Browsing:** User lands on `/projects` -> Selects category filter (e.g., "Cinemas") -> Grid animates to show relevant projects.
- **Deep Dive:** User clicks project card -> Views immersive gallery -> Reads specific stats (Duration, Scope) -> Validates expertise.

## UI Requirements

### Main Gallery (/projects)
- **Filter Bar:** Tab-style or button group filters: All, Cinemas, Business Centers, Residential, Restaurants.
- **Animation:** Smooth shuffle/transition when changing filters.
- **Project Cards:**
  - Large, high-quality thumbnail.
  - Project Title (e.g., "MUVI Cinemas").
  - Subtitle/Location (e.g., "Yasmine Mall - Riyadh").
  - Hover effect revealing "View Case Study" action.

### Project Detail View (/projects/:slug)
- **Photo Carousel:** Large swipeable gallery of site photos.
- **Project Specs Grid:** A standardized data block:
  - **Client:** (e.g., "Compass Co.")
  - **Location:** (City/Mall)
  - **Duration:** (e.g., "81 Days")
  - **Scope:** (e.g., "HVAC First Fix")
- **Narrative:** Brief description of the challenge/solution.
- **Related Projects:** "More like this" suggestion at the bottom.

## Configuration
- shell: true
