---
name: Java Bites Design System
description: Campus food discovery system for SRMIST Java Food Court
colors:
  primary: "#e9a23b"
  primary-light: "#c97808"
  primary-hover: "#f59e0b"
  neutral-bg: "#161513"
  neutral-surface: "#1c1a18"
  neutral-elevated: "#262421"
  text-primary: "#efe9de"
  text-muted: "#aaa398"
  border-default: "#3b3731"
  border-subtle: "#2a2723"
  veg: "#10b981"
  non-veg: "#ef4444"
  star: "#f59e0b"
  gold-sparkle: "#fef08a"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  heading-1:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  heading-2:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  heading-3:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  price:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
    fontVariantNumeric: "tabular-nums"
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  xl: "18px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#20180d"
    rounded: "{rounded.md}"
    padding: "10px 18px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
  badge:
    rounded: "{rounded.full}"
    padding: "4px 10px"
---

## Overview

Java Bites is a campus-first food discovery experience crafted specifically for SRMIST students. The design language fuses a warm, late-night food-court warmth with high-density utility: scanning prices, locating counters, checking dietary requirements, and exploring daily mess menus without sensory overload or unnecessary decorative friction.

## Colors

- **Primary Accent (`#e9a23b` in Dark / `#c97808` in Light):** Warm spiced amber. Used selectively for call-to-actions, active filter states, rating stars, and key interactive highlights.
- **Backgrounds:**
  - Dark: Deep charcoal-espresso `#161513` for maximum comfort under nighttime dorm lighting.
  - Light: Warm parchment `#f7f4ee` retaining character without sterile clinical white.
- **Surfaces:**
  - Card Surface: `#1c1a18` (Dark) / `#fdfbf7` (Light)
  - Interactive / Hover Surface: `#262421` (Dark) / `#efe9df` (Light)
- **Text:**
  - Primary: `#efe9de` (Dark) / `#1f1b16` (Light) - High contrast, legible in direct sunlight.
  - Muted: `#aaa398` (Dark) / `#6f675d` (Light) - 4.5:1+ contrast on cards.
- **Dietary Semantics:**
  - Veg: Emerald Green (`#10b981`) square border with center disc.
  - Non-Veg: Crimson Red (`#ef4444`) square border with center triangle or disc.

## Typography

- **Font Family:** `Inter` variable sans-serif with optimized metrics.
- **Display Headings:** Tight tracking (`-0.025em`), bold or semibold, authentic and clear. Avoid gradient text or faux-luxury serif styling.
- **Price Representation:** Always use `tabular-nums font-semibold` with `₹` currency symbol so columns align cleanly.
- **Measure:** Body text constrained between 50ch and 68ch for effortless reading.

## Layout

- **Max Container:** `max-w-6xl` (1152px) for global pages, `max-w-5xl` for vendor and mess detail flows.
- **Grid Systems:**
  - Vendor directory: 1 col (mobile) → 2 cols (tablet `sm:640px`) → 3 cols (desktop `lg:1024px`).
  - Menu lists: Clean categorized rows with distinct item, dietary icon, and tabular price.
- **Mobile First Touch Targets:** Minimum 44px hit-target for all primary interactive controls.

## Elevation & Depth

- **Subtle Layering:** We avoid artificial neobrutalist block shadows and blurry colored glow halos.
- **Borders:** Thin, crisp 1px borders (`border-border`) paired with 2%–4% background contrast steps to define spatial containers.
- **Card Hover:** Subtle border highlight to primary with 50% opacity (`hover:border-primary/50`) with slight scale (`scale-[1.01]`), never disorienting jumps.

## Shapes

- Rounded corners use a cohesive scale: `rounded-xl` (14px) for cards and modals, `rounded-lg` (10px) for inputs and buttons, `rounded-full` for pill badges.
- Avoid hyper-rounded cartoonish pills for complex containers.

## Components

- **Navbar:** Sticky top with subtle backdrop blur, brand logo, quick links (`Vendors`, `Today's Mess`), theme toggle, and Diwali indicator.
- **Global Search:** Prominent instant search with keyboard navigation, grouped results (Vendors vs Dishes), and quick clear affordance.
- **Filter Bar:** Clean horizontal pill scroll with active indicators, clear feedback, and "Reset all" action.
- **Vendor Cards:** Complete glanceability—cover image with natural ratio, vendor name, cuisine tag, food court stall location, open/closed indicator, and rating.
- **Menu Item Rows:** Left: dietary indicator + dish name; Right: clear tabular price.

## Do's and Don'ts

### Do's
- Emphasize real food court location (e.g. "Stall 4, Near Stairs") so students know where to walk.
- Keep menus quick to scan with immediate Veg / Non-Veg clarity.
- Make search instantly accessible from the first screen.
- Respect `prefers-reduced-motion` across all transitions.

### Don'ts
- Don't use abstract geometric line art or AI-generated decorative blobs that have nothing to do with food.
- Don't push food content below the fold with oversized banners or empty filler cards.
- Don't use raw number input fields for star reviews.
- Don't hide essential vendor info behind hover states that break on mobile touchscreens.
