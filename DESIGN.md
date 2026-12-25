---
name: Java Bites 3.0 Design System
description: Campus Food Culture × Editorial Brutalism for SRMIST Java Food Court
colors:
  paper-bg: "#F2EBDD"
  primary-ink: "#171714"
  primary-accent: "#E64B35"
  secondary-accent: "#D7E85A"
  surface: "#FFFFFF"
  muted-text: "#77766F"
  border: "#D8D1C4"
  veg: "#15803D"
  non-veg: "#B91C1C"
  dark-bg: "#141412"
  dark-surface: "#1D1C19"
  dark-text: "#F2EBDD"
  dark-muted: "#9A978E"
  dark-border: "#2E2D28"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  heading-1:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  heading-2:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  heading-3:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.2
    fontVariantNumeric: "tabular-nums"
  mono-label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.2
  mono-micro:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  none: "0px"
  sm: "2px"
  md: "4px"
  lg: "6px"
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
    backgroundColor: "{colors.primary-ink}"
    textColor: "{colors.paper-bg}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-accent:
    backgroundColor: "{colors.primary-accent}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-ink}"
    rounded: "{rounded.sm}"
    padding: "10px 18px"
  badge:
    rounded: "{rounded.sm}"
    padding: "2px 8px"
---

## Overview

Java Bites 3.0 embodies **Campus Food Culture × Editorial Brutalism**—an independent campus food publication backed by a fast, scannable directory for SRMIST students. Warm paper (`#F2EBDD`) and deep ink (`#171714`) ground the system, while chilli red (`#E64B35`) and acid yellow (`#D7E85A`) provide sharp editorial punctuation.

## Colors

- **Paper Background:** `#F2EBDD`
- **Primary Ink:** `#171714`
- **Primary Accent (Chilli Red):** `#E64B35`
- **Secondary Accent (Acid Yellow):** `#D7E85A` (used sparingly for live status and key highlights)
- **White Surface:** `#FFFFFF`
- **Muted Text:** `#77766F`
- **Border:** `#D8D1C4`

## Typography

- **Display (`Space Grotesk`):** Confident, tightly tracked (`-0.035em`) editorial headlines and section titles.
- **Body (`Inter`):** Clean, legible UI copy and dish names.
- **Mono (`JetBrains Mono`):** Prices (`₹80`), stall codes, timings, and metadata labels with `tabular-nums`.

## Layout & Shapes

- Sharp, printed-menu geometry (`0px`–`4px` radii) and crisp `1px` borders (`#D8D1C4` / `#171714`).
- Asymmetric editorial grids on the homepage; clean high-density tables and lists on vendor menus.
- Zero glassmorphism, zero soft SaaS shadows, zero decorative blobs.
