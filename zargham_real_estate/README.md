# Zargham Real Estate · Sadiqabad

> [!IMPORTANT]
> **Unofficial portfolio demo.** This project is not an agency-owned website. It publishes no property listings, prices, approvals, booking flow, or lead collection.

**Category:** Real estate · **Location:** Sadiqabad, Punjab · **Stack:** HTML, Tailwind CSS v4, JavaScript · **Runtime dependencies:** None

## Explore the demo

| Page | What it covers |
| :--- | :--- |
| [Overview](index.html) | A local orientation and paths for residential or commercial research |
| [Residential](residential.html) | Choosing criteria, visiting homes, and comparing shortlists |
| [Commercial](commercial.html) | Matching space to operations and identifying checks before a decision |
| [Property Journey](property-journey.html) | Six checkpoints from briefing to keeping a transaction record |
| [About & Sources](about.html) | Public sources and the limits of the demo |
| [Viewing Checklist](viewing-checklist.html) | Seven prompts for recording comparable notes during property visits |
| [Contact](contact.html) | Directory-listed office information and direct links to source profiles |

## Run locally

1. Download or clone this directory. Viewing the checked-in build needs no dependencies or keys.
2. Open `index.html` directly, or run `python3 -m http.server 8000` from this folder.
3. With the local server, open `http://localhost:8000/`.
4. Use the navigation to move between the seven stand-alone pages. If JavaScript is disabled, all content, links, and navigation still work.

<details>
<summary><strong>File layout and editing notes</strong></summary>

```text
.
├── index.html                Overview
├── residential.html          Home-search guide
├── commercial.html           Business-space guide
├── property-journey.html     Research workflow
├── about.html                Provenance
├── contact.html              Directory links
├── viewing-checklist.html    On-site checklist
└── assets/
    ├── architecture.svg      Original decorative drawing
    ├── tailwind.css          Editable stylesheet and Tailwind utilities
    ├── site.css              Compiled stylesheet for static hosting
    └── site.js               Optional entrance animation
```

Edit body copy in the relevant page. Edit color tokens and Tailwind utilities in `assets/tailwind.css`. The optional motion effects respect reduced-motion settings.

</details>

## Rebuild the CSS

```sh
npm ci
npm run build:css
```

Tailwind is used only at build time. Commit the compiled stylesheet alongside changes to its source. Static hosting does not fetch Tailwind from a CDN or require Node.js.

## Sources and usage limits

- [Zameen agency profile](https://www.zameen.com/agents/Sadiqabad/Zargham_Real_Estate-163088/): name, location and residential/commercial categories.
- [Zamulk agency profile](https://live.zamulk.com/agent/zargham-real-estate-167): office reference and a direct route to its published directory contact.
- The SVG is a generic illustration, not a depiction of agency premises. All page metadata uses noindex/nofollow for the demo. That is not an access control; use restricted hosting if preview visibility matters.

**Suggested repository topics:** `real-estate` · `sadiqabad` · `static-site` · `vanilla-javascript` · `responsive-design` · `portfolio-demo`

Developed by [Ayamil](https://ayamilcoders.com/) [Coders](https://wa.me/923127592672).
