# CateredBySaifa Website Design

**Date:** 2026-03-06
**Type:** Public-facing marketing/portfolio site

## Overview

A single-page, warm and homey marketing website for CateredBySaifa, a catering business. The site showcases event photography, tells the brand story, collects testimonials, and provides a contact form for booking inquiries.

## Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS
- **No routing** — single-page with smooth scroll anchor links
- **Assets:** Event photos served from `/public/EventPhotos/`

## Visual Design

- **Palette:**
  - Background: `#FAF7F2` (warm cream)
  - Accent: `#C4622D` (terracotta/burnt orange)
  - Text: `#3B2A1A` (deep brown)
- **Typography:**
  - Headings: Playfair Display (serif, Google Fonts)
  - Body: Inter or Lato (sans-serif)
- **Texture:** Subtle grain/linen texture on hero background for handcrafted feel
- **Imagery:** Real event photos from `EventPhotos/` used in gallery and hero

## Sections & Components

### Navbar
- Sticky top bar
- Business name/logo on the left
- Smooth-scroll anchor links on the right (About, Gallery, Testimonials, Contact)

### Hero
- Full-viewport section
- Event photo as background with warm overlay
- Headline + tagline
- "Get in Touch" CTA button scrolling to Contact

### About
- Two-column layout: photo on one side, personal story text on the other
- Warm, personal tone

### Gallery
- Masonry or CSS grid layout of event photos
- Click-to-open lightbox modal for full-screen viewing

### Testimonials
- Grid or simple card layout of 3 quote cards
- Name, quote, event type

### Contact
- Side-by-side layout:
  - Left: contact details (phone, email, social links)
  - Right: inquiry form (name, email, event type, message, submit button)

### Footer
- Business name, tagline
- Social media links

## Data Flow

- All data (testimonials, contact info) is static — hardcoded in component files
- Contact form is frontend-only (no backend); can be wired to Formspree or EmailJS in a future iteration
- Gallery images pulled from `/public/EventPhotos/` directory

## Error Handling

- Fallback `alt` text on all images for accessibility
- Form fields have required validation and basic error states
- Images use `loading="lazy"` for performance

## File Structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Gallery.jsx
    Lightbox.jsx
    Testimonials.jsx
    Contact.jsx
    Footer.jsx
  App.jsx
  index.css
public/
  EventPhotos/
    IMG_9664.JPG
    IMG_9506.JPG
```
