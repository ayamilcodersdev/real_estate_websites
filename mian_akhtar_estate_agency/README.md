# VIEWING GRID — Mian Akhtar Estate Agency

[**Open the live concept ↗**](https://ayamilcodersdev.github.io/real_estate_websites/mian_akhtar_estate_agency/) · [Category gallery](https://ayamilcodersdev.github.io/real_estate_websites/) · [Main portfolio](https://ayamilcodersdev.github.io/website_portfolio/)

![HTML](https://img.shields.io/badge/HTML5-static-202b31?style=flat-square) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-a04435?style=flat-square) ![JS](https://img.shields.io/badge/JS-vanilla-dca98f?style=flat-square)

> Independent Ayamil Coders portfolio concept. Not Mian Akhtar Estate Agency’s official, commissioned or endorsed website.

## Design language

An editorial property-viewing grid: large bold typography, fine architectural guide lines, slate ink, baked terracotta, warm ivory and tactile neutral colours. Seven chapters contain seven substantial viewport-style full-width sections each. Original graphic plates illustrate questions, room relationships, a street interface, a conceptual route, evidence classification and a two-option worksheet. All are imaginary, not maps, property photos or measured drawings. The comparison table is a single continuous worksheet rather than card-based content.

## Chapter map

| Chapter | Entry | Practical focus |
|---|---|---|
| Overview | [index.html](index.html) | A framework for the next viewing. |
| Homes | [homes.html](homes.html) | Look beyond the room photograph. |
| Workspaces | [workplaces.html](workplaces.html) | Observe the conditions of work. |
| Approach | [approach.html](approach.html) | A viewing begins before the entrance. |
| Evidence | [evidence.html](evidence.html) | Make the difference visible. |
| Compare | [compare.html](compare.html) | One set of questions. |
| Sources | [sources.html](sources.html) | Public context, independent design. |

## Source review on 27 December 2026

- [Mian Akhtar Estate Agency public Zameen profile](https://www.zameen.com/agents/Sadiqabad/Mian_Akhtar_Estate_Agency-162864/) identifies the agency in Sadiqabad, Pakistan and describes residential/commercial property work. No promotional claims or current listings were reproduced.
- Exact-name and city searches did not surface a functioning standalone official website attributable to this agency. Other similarly named businesses and people were excluded.
- Only broad city-level and property-category context is asserted; no current availability, prices, contact details, address, staff identities, hours, permissions, legal status, valuations or investment promises.

## Technical flow

- Seven semantic static HTML chapters; local Tailwind CSS layout utilities plus bespoke responsive CSS.
- Fullscreen native mobile details menu; optional JavaScript for Escape, focus cycling/restoration, section progress, active navigation and linework transitions. Reduced motion is respected; content and basic navigation remain available without JS.
- The Compare page's two-option worksheet checks whether a question has been considered, not which option is better. State stays in the current page and is cleared on reload. No user details, data transmission, lead forms, login, tracking, external JS, booking, inventory feeds or backend.
- Every project URL is relative, to work with GitHub Pages subdirectories.

## Local preview

From the category repository, run `python -m http.server 8000` and open `http://localhost:8000/mian_akhtar_estate_agency/`. Traverse all seven pages, test the keyboard-operated mobile menu, and compare using anonymous checkboxes before resetting them. Test reduced motion and disabled JS for progressive enhancement.

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).

## Verification (27 December 2026)

Passed 28 responsive Chromium checks (320/390/768/1440 × seven pages), seven no-JavaScript navigation/content checks, three compact keyboard menu tests with Escape and focus return, four two-option worksheet/reset tests and scroll animation/progress. All internal links and unique IDs validated. 19 real browser screenshots captured, with representative mobile and desktop homepage, interior, menu and worksheet screenshots visually reviewed. Section labelling refined and responsive/interaction checks rerun; no horizontal overflow or page errors during the tests.
