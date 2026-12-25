# PLOT NOTES — Rana Javed Property Dealer

[**Open live concept ↗**](https://ayamilcodersdev.github.io/real_estate_websites/rana_javed_property_dealer/) · [Category gallery](https://ayamilcodersdev.github.io/real_estate_websites/) · [Main portfolio](https://ayamilcodersdev.github.io/website_portfolio/)

![HTML](https://img.shields.io/badge/HTML5-static-24231f?style=flat-square) ![Tailwind](https://img.shields.io/badge/Tailwind-CSS-a82f25?style=flat-square) ![JS](https://img.shields.io/badge/JavaScript-vanilla-283c83?style=flat-square)

> [!NOTE]
> Independent design portfolio study by Ayamil Coders. Not the official website, commissioned work or endorsement of Rana Javed Property Dealer.

## Design direction

Plot Notes uses a cadastral-notebook visual language, heavy sans typography, signal red, warm ivory, black ink, blue contrast and original schematic survey plates. It consists of seven static chapters, each with seven substantive full-width sections. The pages alternate asymmetric text and diagrams, a wider red timeline-style composition, darker interpretation plates and a calm closing spread. All illustrations are conceptual, not geospatial or actual plans.

## Page guide

| Chapter | File | Focus |
|---|---|---|
| Start | [index.html](index.html) | See land with a more careful eye. |
| Residential | [residential.html](residential.html) | Read a potential home site in context. |
| Commercial | [commercial.html](commercial.html) | Consider the place before the plan. |
| Access | [access.html](access.html) | A route is a sequence, not just a line. |
| Evidence | [evidence.html](evidence.html) | Keep the unknowns in view. |
| Notebook | [notebook.html](notebook.html) | A quiet tool for your next visit. |
| Sources | [sources.html](sources.html) | Know where the names came from. |

## Source notes (25 December 2026)

- [Zameen public agency profile](https://www.zameen.com/agents/Sadiqabad/Rana_Javed_Property_Dealer-167836/) identifies Rana Javed Property Dealer in Sadiqabad, Pakistan.
- [PakRealEstate directory listing](https://www.pakrealestate.com/az-agents-directory/real-estate-agents/sadiqabad-All.html) was corroborated in indexed public search; direct page retrieval did not load in the research tool.
- [Historical residential advertisement](https://www.zameen.com/Property/sadiqabad_others_residential_plot_for_sale_at_azizabad-12484388-10077-2.html) and [historical commercial advertisement](https://www.zameen.com/Property/sadiqabad_manthar_road_commercial_plot_for_sale-12484390-12403-2.html) identify the agency and show the respective property as no longer available. They are cited only to motivate the editorial guide. No price, address or listing offer is re-created.
- A public search did not surface an attributable functioning standalone official site for this Sadiqabad agency. No claims about current availability, agency contact details, staff identities, opening hours, fees, rights, approvals, legal status, valuations or future returns appear here.

## Technical map

- `index.html` and six separate interior chapters use semantic HTML, four compact local Tailwind layout utilities, bespoke responsive CSS and original inline SVG illustrations.
- `assets/site.js` progressively enhances the fullscreen menu, focus cycling and Escape, active section marker, scroll progress and plate paths. Reduced-motion preferences are respected. Every chapter is readable without JS; native details element provides the no-JS mobile menu.
- The private notebook's preparation checklist is page-local and transient. No personal information is submitted or stored; there are no remote scripts, trackers, external APIs, forms collecting leads, checkout or backend.
- Links are relative and work on GitHub Pages subdirectories.

## Local preview

From the category repository root, run `python -m http.server 8000`, and open `http://localhost:8000/rana_javed_property_dealer/`. Open each navigation link, test the menu using a keyboard and test the checklist with a reset. Use reduced-motion and JS-disabled browser settings to verify progressively enhanced navigation.

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).

## Verification (25 December 2026)

Passed 28/28 Chromium responsive checks (320, 390, 768 and 1440 pixels × seven pages), 7/7 no-JavaScript mobile menu/content tests, three compact keyboard menu tests including Escape and focus restoration, four checklist state/reset checks and the desktop scroll/progress/active plate test. Verified internal links and unique IDs. 15 actual browser screenshots captured; representative mobile and desktop homepage, interior, overlay and checklist screenshots reviewed, with mobile menu and hover contrast refinements retested. No horizontal overflow or page errors during responsive tests.
