# The Parcel Atlas — Al Raheem Property Advisor

**[Open the live concept](https://ayamilcodersdev.github.io/real_estate_websites/al_raheem_property_advisor/)** · **[Real Estate gallery](https://ayamilcodersdev.github.io/real_estate_websites/)**

> This is an independent Ayamil Coders portfolio website and not the agency's official website. It contains no live property listings, agency service promises, current ratings, affiliations, contact details, prices, or transaction forms.

## Concept

The Parcel Atlas is an architectural-editorial observation guide with original fictional schematic plates, seven distinct pages and a private evidence board. It helps a visitor organize generic questions about use, access and layout, without pretending to verify property ownership, price or legal status.

## Page map

| Page | Purpose | Sections |
|---|---|---:|
| index.html | Introduction and links to six chapters | 7 |
| homes.html | Residential everyday-use observations | 7 |
| workspaces.html | Generic commercial workflow questions | 7 |
| land.html | Reading physical boundaries, approaches and services without asserting official rights | 7 |
| arrival.html | Route and visit preparation | 7 |
| evidence.html | Offline local-only observation board | 7 |
| sources.html | Source notes, identity limits and non-affiliation disclosure | 7 |

## Implementation

Plain HTML, local Tailwind CSS 3.4.17 compiled utilities, original CSS and a small Vanilla JS module. Seven local SVG architectural illustrations are fictional schematic studies, not maps, listing photography, building designs or measured plans. Includes a full-screen navigation overlay, keyboard focus trapping, Escape dismissal, responsive layout, print style, reduced-motion support and accessible local-storage state indicators.

The evidence board saves six statuses plus optional non-sensitive notes only in browser local storage. It sends no data to any server. The reset button clears the stored board; no account, analytics, lead form or external editing service is used.

## Public reference sources

- [DHA Bahawalpur 2025 dealer directory PDF, page 1](https://www.dhabahawalpur.com/img/download/DHA%20Bahawalpur%20Dealers%20Rating%20-%20Update%202025.pdf#page=1)
- [DHA360 public agency directory](https://dha360.pk/agents/list?agencies=10&agents=13&dhaAgents=3)

Both public records associate the agency name with Sadiqabad, District Rahim Yar Khan, Punjab. This concept intentionally uses only the public name and city. It makes no claim about current status, ranking, identity of people, property availability or official agency operations. Results include similarly named organisations in other cities; they are not treated as part of this design. An attributable standalone agency website was not found in the scoped search on December 31, 2026.

## Preview locally

Serve the repository root with `python -m http.server 8000`, then open `http://localhost:8000/al_raheem_property_advisor/`. Assets use relative paths so GitHub Pages works in its subfolder. No API key or network dependency is required. Tailwind can be recompiled from the base/components/utilities directives using the official 3.4.17 CLI and all seven HTML files as its content sources.

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).
