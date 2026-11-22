# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are SRM Institute of Science and Technology (SRMIST KTR) students, hostellers, day scholars, and campus staff.
- **Context:** Hungry students between classes, during lunch rush, or in evening hours trying to decide what to eat at the SRM Java food court without standing in 20-minute lines just to see the menu.
- **Hostellers:** Need quick, accurate daily hostel mess schedules (Breakfast, Lunch, Snacks, Dinner) to decide whether to eat at the mess or visit the food court.

## Product Purpose

Java Bites is the central food discovery platform for the SRMIST Java Food Court. It brings every food stall, menu item, price, dietary classification (Veg/Non-Veg), opening status, and student review into one responsive, fast-loading digital directory. Success means a student can find what to eat, where it is located in the court, and how much it costs within 5 seconds.

## Positioning

Unlike generic food delivery apps (Zomato/Swiggy) that do not cover campus food court counters or require delivery fees, and unlike paper menus or chalkboard notices that are easily missed, Java Bites is exclusively curated for the on-campus SRM food court experience with real stall locations, budget filters (under ₹50, ₹100, ₹150), and daily hostel mess schedules.

## Operating Context

- **Environment:** Noisy, crowded campus food court, campus Wi-Fi or intermittent 4G/5G mobile data, viewed predominantly on smartphones (iOS Safari, Android Chrome) between lectures.
- **Time pressure:** Short 15-minute class breaks or packed 1-hour lunch slots where quick scanning and minimal data usage are paramount.

## Capabilities and Constraints

- **Capabilities:**
  - Fuzzy global search for vendors and specific dishes across all menus.
  - Category, cuisine, budget, and dietary (Veg/Non-Veg) filtering.
  - Detailed vendor stall information (location in court, operating hours, phone, full itemized menu with prices).
  - Student reviews with star ratings and feedback.
  - Dedicated hostel mess weekly menu schedule with automatic "today" detection.
  - Festive celebration modes (e.g. 30-Hour Diwali mode).
- **Constraints:**
  - Supabase database schema and live data must not be modified.
  - Slug-based vendor routing must be strictly preserved (`/vendors/[slug]`).
  - Fast client-side performance: no heavy animation libraries, minimal layout shifts, accessible contrast.
  - Preserves dark food-court atmosphere with warm amber/gold accents.

## Brand Commitments

- **Name:** Java Bites
- **Voice:** Direct, campus-smart, approachable, authentic, food-forward.
- **Palette:** Warm dark food-court background (`#161513`), elevated surfaces (`#1c1a18`, `#262421`), crisp typography (`#efe9de`), signature food amber/gold accent (`#e9a23b` dark / `#c97808` light).
- **Integrity:** Never fabricate food prices, reviews, or stall information.

## Evidence on Hand

- 10+ active vendors with menus, prices, and cuisine metadata in Supabase.
- Student review database.
- Weekly SRM hostel mess menu schedule (`data/messMenu.ts`).
- Campus food photography assets and SVG identity.

## Product Principles

1. **Food First:** The UI should immediately evoke warmth, food cravings, and discovery—not feel like an enterprise SaaS dashboard or generic e-commerce template.
2. **Speed & Glanceability:** Information density must be optimized for fast mobile scanning—prices, veg/non-veg tags, and stall spots visible at a glance.
3. **Campus Honesty:** Authentic prices, actual stall locations in the food court, and real student reviews.
4. **Touchscreen Native:** 44px+ touch targets, thumb-friendly filters, and fluid responsiveness across every device.
