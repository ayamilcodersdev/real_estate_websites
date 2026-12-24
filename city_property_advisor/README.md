# THE CITY LEDGER — City Property Advisor

[**Open the live concept ↗**](https://ayamilcodersdev.github.io/real_estate_websites/city_property_advisor/) · [Category gallery](https://ayamilcodersdev.github.io/real_estate_websites/) · [Main portfolio](https://ayamilcodersdev.github.io/website_portfolio/)

![HTML](https://img.shields.io/badge/HTML5-static-192e27?style=flat-square) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-a6a768?style=flat-square) ![JavaScript](https://img.shields.io/badge/JS-vanilla-e98550?style=flat-square)

> [!NOTE]
> Independent portfolio study from Ayamil Coders, inspired by a public agency profile. Not the official City Property Advisor website, not commissioned by or endorsed by the organization.

## Design direction

The City Ledger is a seven-chapter editorial reading experience. Cream paper and rich forest ink, olive and fern plates, tangerine construction marks and a contrasting serif/monospace hierarchy create a graphic architectural notebook. Every chapter includes seven large edge-to-edge sections. Asymmetric alternating layouts, route drawings, plan diagrams, a section study, a timeline, a matrix and a field-note plate create a distinct visual rhythm. All diagrams are original conceptual illustrations: they are not maps, plans, real buildings or proportions at scale.

## Page guide

| Chapter | File | Practical focus |
|---|---|---|
| Overview | [index.html](index.html) | A deliberate way to read a property. |
| Homes | [residential.html](residential.html) | Residential spaces, from arrival to retreat. |
| Business | [commercial.html](commercial.html) | A commercial space is a set of operations. |
| Rental | [rental.html](rental.html) | Make the occupancy plan visible. |
| Ownership | [ownership.html](ownership.html) | Read a non-rental property with its future in mind. |
| Field notes | [viewing.html](viewing.html) | An observation sheet, not a listing form. |
| Sources | [sources.html](sources.html) | Independent design, transparent sourcing. |

## Source and limits

The agency-authored [public City Property Advisor profile on Zameen](https://www.zameen.com/agents/Sadiqabad/City_Property_Advisor-180781/) was reviewed 24 December 2026. It identifies the agency as being in Sadiqabad and describes residential and commercial property work, with rental and non-rental management. Same-name listings for other cities were excluded. No functioning standalone official website attributable to the Sadiqabad agency was found in the public search. No actual listings, prices, address, staff, contacts, availability, fees, legal guidance, or investment promises are asserted. The conceptual logo and drawings are original and do not reproduce the agency's branding.

## Technical flow

- Seven semantic HTML entry points; each is complete and readable without JavaScript.
- Local Tailwind utilities in `assets/tailwind.css` plus independent component styling in `assets/site.css`.
- `assets/site.js` progressively enhances the fullscreen menu, keyboard focus, active section markers, progress indicator and illustration transitions. Reduced-motion preference is respected.
- The field notes chapter includes an optional transient five-item preparation checklist; nothing is transmitted or persisted after reload.
- All internal URLs are relative; no backend, external scripts, tracker, listing ingestion or lead submission.

## Preview

Serve the category repository root through a local static server:

```sh
python -m http.server 8000
```

Visit `http://localhost:8000/city_property_advisor/`; use the primary navigation to traverse all seven chapters. Try compact mobile, wide desktop, reduced motion, keyboard-only menu and the private checklist. Test the category gallery link and each page's footer navigation. GitHub Pages serves the same files from `main`.

## Attribution

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).

## Verification (24 December 2026)

28/28 Chromium viewport checks passed (320, 390, 768, 1440 px × 7 pages); 7/7 no-JavaScript checks passed. Keyboard menu opening, Escape/focus return and navigation passed at three compact viewports; checklist state/reset passed at four viewports; scroll transition/progress and section jump passed. 14 actual homepage/interior screenshots were captured, with representative results visually reviewed. No JavaScript page errors or horizontal viewport overflow appeared in responsive checks.
