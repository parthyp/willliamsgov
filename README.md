# City of Williams, AZ — Website Rebuild

A static website for the City of Williams. It works on phones and is built for accessibility (ADA / WCAG 2.1 AA). The design is "modern Main Street": pine green, Route 66 rust and gold, letterpress slab-serif headings, and an illustrated downtown skyline.

## Structure
- `src/pages/*.html`: page content. **Edit these files.**
- `src/partials/header.html`, `footer.html`: the shared header, nav and footer.
- `css/styles.css`, `js/main.js`, `images/seal.svg`
- `build.py`: puts each page together with the header and footer, and writes the finished `*.html` files to the repo root.

```bash
python3 build.py
```

Then open `index.html` or deploy the repo root to any static host (GitHub Pages, Netlify, etc.).

## Accessibility features
- Skip link, semantic landmarks, one `h1` per page, breadcrumb navigation
- Menus that work by keyboard, with the right `aria-expanded` state; Escape closes them
- Visible focus rings and touch targets of at least 44px
- Color contrast that meets AA; the site respects "reduce motion"
- Contact form errors are announced and linked to their fields with `aria-describedby`
- Wide tables scroll inside their own box on phones, not across the whole page
- Passes axe-core (WCAG 2.1 A/AA + best practices) on every page

## Before launch: verify
The original site could not be fetched during the build, so these items are placeholders or general public information:
council member names, meeting dates, department phone numbers, news items, links for online payments, agendas and jobs, and social media URLs.
