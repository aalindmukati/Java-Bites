---
name: Java Bites 2.0 Design System
description: Editorial Minimalism × Premium Food Discovery for SRMIST Java Food Court
colors:
  primary: "#D97736"
  primary-hover: "#C26528"
  neutral-bg: "#F7F5F0"
  neutral-surface: "#FFFFFF"
  neutral-elevated: "#EFECE6"
  text-primary: "#20201E"
  text-muted: "#85847D"
  border-default: "#E8E4DC"
  border-subtle: "#EFECE6"
  veg: "#15803D"
  non-veg: "#B91C1C"
  star: "#D97736"
  dark-bg: "#161513"
  dark-surface: "#1E1C1A"
  dark-text: "#EFE9DE"
  dark-muted: "#9E9B93"
  dark-border: "#2E2B27"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  heading-1:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  heading-2:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  heading-3:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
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
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
  "3xl": "64px"
components:
  button-primary:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.neutral-surface}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
  button-accent:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral-surface}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
  button-outline:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
  badge:
    rounded: "{rounded.sm}"
    padding: "4px 8px"
---

## Overview

Java Bites 2.0 pairs **Editorial Minimalism** with **Campus Food Discovery**. Designed for SRMIST students, it prioritizes fast scanning, generous whitespace, warm paper-and-ink contrast, and authentic food photography—using `#D97736` burnt-ochre orange sparingly for key actions and indicators.

## Colors

- **Primary Background:** `#F7F5F0` (Warm Stone Paper) / `#161513` (Dark Mode)
- **Surface:** `#FFFFFF` (Crisp White) / `#1E1C1A` (Dark Mode)
- **Primary Text:** `#20201E` (Warm Charcoal Ink) / `#EFE9DE` (Dark Mode)
- **Secondary Text:** `#85847D` (Muted Slate Stone) / `#9E9B93` (Dark Mode)
- **Accent:** `#D97736` (Spiced Terracotta/Ochre) — used sparingly for primary focus, active indicators, and key calls to action.
- **Borders:** `#E8E4DC` (Warm Hairline) / `#2E2B27` (Dark Mode)

## Typography

- **Font Family:** `Inter` with crisp optical tracking (`-0.025em` to `-0.03em` on display headings).
- **Hierarchy:** Clear contrast between editorial display headlines, `1.5rem` section headings, `0.9375rem` body copy, and `0.8125rem` metadata.
- **Numerals:** All prices and ratings use `tabular-nums` so columns align cleanly.

## Layout

- **Max Container:** `max-w-6xl` (1152px) across discovery pages; `max-w-5xl` (1024px) for vendor detail and mess schedule pages.
- **Whitespace:** Generous vertical rhythm (`py-12` to `py-16`) and clean hairline dividers (`border-border`) instead of stacked boxes.

## Elevation & Depth

- Flat, editorial layering using `#F7F5F0` canvas, `#FFFFFF` cards, and `1px` `#E8E4DC` borders.
- Avoid heavy drop shadows, colored glows, and decorative glassmorphism.

## Shapes

- Restrained border radii: `8px` (`rounded-lg`) for inputs, buttons, and chips; `12px` (`rounded-xl`) for vendor cards and menu containers.

## Components

- **Navbar:** Minimal sticky header (`h-16`) with brand mark, `Stalls` and `Today's Mess` links, and theme toggle.
- **Search:** Clean, high-contrast `#FFFFFF` input with instant fuzzy results grouped by Stalls and Dishes.
- **Vendor Cards:** Photography-led `aspect-[4/3]` cards with prominent name, subtle open/closed status, and stall location.
- **Menu Rows:** Hairline-divided rows with Veg/Non-Veg indicator, dish name, and right-aligned tabular price.

## Do's and Don'ts

### Do's
- Lead with food photography, clear stall names, and scannable prices.
- Use generous whitespace and hairline borders to organize dense menus.
- Keep touch targets comfortable (minimum 40–44px for interactive controls).

### Don'ts
- Don't use kickers/eyebrows above headings.
- Don't add decorative blobs, gradient text, or glassmorphism overlays.
- Don't hide essential stall info behind hover-only interactions.
