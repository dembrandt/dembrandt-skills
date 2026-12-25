---
name: semantic-html-and-seo
description: Semantic HTML5, SEO basics, alt text, progressive enhancement and SPA concerns. Use when building web UI, reviewing markup or optimising for search.
metadata:
  priority: 8
  pathPatterns:
    - "**/*.html"
    - "**/*.tsx"
    - "**/*.jsx"
    - "**/*.vue"
    - "**/*.svelte"
    - "app/**"
    - "pages/**"
    - "src/**"
  promptSignals:
    phrases:
      - "seo"
      - "semantic html"
      - "alt text"
      - "meta tags"
      - "progressive enhancement"
      - "spa"
      - "open graph"
      - "structured data"
      - "sitemap"
      - "noindex"
      - "html5"
      - "localstorage"
      - "sessionstorage"
      - "personalization"
      - "remember user preference"
retrieval:
  aliases:
    - seo
    - semantic html
    - alt text
    - progressive enhancement
    - html5 best practices
    - meta tags
    - open graph
    - structured data
    - spa seo
    - client-side storage
    - localStorage personalization
  intents:
    - improve seo
    - add alt texts
    - write semantic html
    - optimise for search engines
    - add open graph tags
    - make spa crawlable
    - persist user preferences client-side
    - personalise based on stored state
  examples:
    - add proper meta tags to this page
    - write semantic html for this component
    - how do I make this SPA SEO friendly
    - add alt texts to all images
    - remember the user's last view with localStorage
    - personalise this returning-user experience
---

# Semantic HTML and SEO

Good HTML is not just markup — it is the contract between your content, search engines, assistive technologies, and the browser. Semantic HTML, correct metadata, and progressive enhancement make UI resilient, findable, and accessible by default.

---

## Semantic HTML5

Use the element that describes the content's meaning, not just its appearance.

**The design comes out of the markup.** Write the HTML first: what is the title, the list, the action, the side note. That order and nesting is the visual hierarchy, and the styling makes it visible. When the page makes no sense with the styles off, or a style has no element to belong to, fix the structure before the CSS.

**The design system speaks the same language.** Meaning picks the element, the element takes a role from the design system, and the role holds the values: a timestamp is `<time>`, its role is metadata, and metadata decides colour, size and weight. Name roles, components and tokens by what they are for (`metadata`, `danger`), not by how they look (`grey-small`, `red`). Then one change to the role reaches every place that means the same thing.

### Document structure
```html
<header>       <!-- site header, logo, primary nav -->
<nav>          <!-- navigation links -->
<main>         <!-- primary page content, one per page -->
<article>      <!-- self-contained content: blog post, product card, news item -->
<section>      <!-- thematic grouping with a heading -->
<aside>        <!-- tangentially related content: sidebar, callout -->
<footer>       <!-- site footer, secondary links, copyright -->
```

### Headings
One `<h1>` per page — the primary topic. Headings form an outline: do not skip levels (`h1` → `h3` without `h2`).

```html
<h1>Product name</h1>
  <h2>Features</h2>
    <h3>Feature detail</h3>
  <h2>Pricing</h2>
```

**Level comes from the outline, look from a class.** When size hangs on the tag, fixing a skipped level resizes the text, so outlines stay broken to protect the layout. Render editor-written content so its top heading becomes `h2`; the rule then does not rest on every editor remembering it.

### Landmark names
A `<section>` is a landmark only when it has a name. For a section worth jumping to, point `aria-labelledby` at its own visible heading instead of writing hidden text that drifts and needs its own translation. When a page has several `<nav>` elements, give each a short `aria-label`.

### Interactive elements
```html
<button>   <!-- clickable action, submits or triggers JS -->
<a href>   <!-- navigation to a URL -->
<input>    <!-- user data entry -->
<select>   <!-- option selection -->
<details> / <summary>  <!-- native disclosure/accordion -->
```

Never use `<div>` or `<span>` as interactive elements without full ARIA annotation — and even then, prefer the native element.

### Small and Muted Text

Muted and small is how the metadata role looks, so it lives in that role's class, here `.meta`. The element says what the text is:

```html
<p class="meta">Updated <time datetime="2026-12-26T09:30:00+02:00">2 hours ago</time></p>

<label for="vat">VAT number</label>
<input id="vat" aria-describedby="vat-hint">
<p id="vat-hint" class="meta">Starts with the country code</p>

<p><small>Prices exclude VAT.</small></p>
```

- `<time>` carries the exact moment when the text is relative.
- `<small>` is for side comments such as legal text and copyright, not for making text small.
- A muted line under a title is a `<p>`, never an `<h5>` or `<h6>` chosen for its size.

---

## Images and Alt Text

Every `<img>` needs an `alt` attribute. What goes in it depends on context.

| Image type | Alt text |
|---|---|
| Informative (product photo, chart) | Describe content: `alt="Red leather sofa, three-seater"` |
| Functional (icon button, logo link) | Describe function: `alt="Go to homepage"` |
| Decorative | Empty: `alt=""` — screen readers skip it |
| Complex (chart, diagram) | Short alt + longer description nearby or in `<figcaption>` |

```html
<!-- Informative -->
<img src="sofa.jpg" alt="Red leather sofa, three-seater">

<!-- Decorative -->
<img src="divider.svg" alt="">

<!-- With caption -->
<figure>
  <img src="chart.png" alt="Bar chart showing revenue growth Q1–Q4 2025">
  <figcaption>Revenue grew 42% year-on-year in Q4 2025.</figcaption>
</figure>
```

---

## SEO Fundamentals

### Title and description
```html
<title>Product Name — Short descriptor | Brand</title>
<meta name="description" content="One or two sentences. What this page is, who it is for, what they will find.">
```

- Title: 50–60 characters. Most important keyword first.
- Description: 120–160 characters. Shown in search results — write for the human, not the algorithm.

### Canonical URL
```html
<link rel="canonical" href="https://example.com/the-definitive-url">
```

Prevents duplicate content penalties when the same page is accessible via multiple URLs.

**A published slug stays.** Links, rankings and citations point at it. Improve a page through its title, description, `h1` and body; if a move is unavoidable, redirect the old address with a 301.

### Sitemap and noindex
List the canonical address of every public page in `sitemap.xml` and nothing else, each address answering 200. Take `lastmod` from the page's own content, not from shared records such as a footer or related items: one shared edit would stamp every page with the same date, and the date would stop saying what changed.

Keep cart, sign-in, admin and preview pages out of the index with an `X-Robots-Tag: noindex` header, which also covers client-rendered shells. Do not block the same pages in `robots.txt`: a crawler that may not fetch the page never sees the header.

### Open Graph (social sharing)
```html
<meta property="og:title" content="Page title">
<meta property="og:description" content="Page description">
<meta property="og:image" content="https://example.com/og-image.jpg">
<meta property="og:url" content="https://example.com/page">
<meta property="og:type" content="website">

<!-- Twitter/X -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Page title">
<meta name="twitter:image" content="https://example.com/og-image.jpg">
```

OG image: 1200×630px. Appears when the URL is shared on Slack, LinkedIn, Twitter, iMessage.

**The card's headline is the reader's phrase, not the article's insight.** A feed supplies no context, so a line that needs the article to make sense reads as nonsense to a scrolling stranger. Put the plain promise they are already looking for on the card, in the vocabulary of the platform they are on, and keep the clever line for the page.

**Adapt a card to a platform by mode, not by shade.** Against a light feed a dark card reads as an ad banner; the fix is a light card on that platform's own ground, not a warmer navy or a softer blue. A hue nudge is invisible next to the platform's chrome and costs a round trip for nothing. Tone tweaks come after the mode is right.

**The OG image is the page's own hero.** By default, capture the hero at its native box, so the preview matches the page it opens; a separately drawn card has to be kept in step by hand. Draw one only when the hero cannot carry the page's point on its own. Previews are often shown at half size, so set the captured type large enough to read at 0.5×. Never stretch a capture to fit the frame. When the platform's feed calls for the other mode (see above), capture the hero in that mode.

**Other starting points, by page.** These are ideas, not rules; pick what says most at a glance:

- **Home page:** the logo on a brand ground, or one line of promise beside a product shot.
- **Section, docs or changelog:** one template, the logo plus the page's name.
- **Product page:** the product itself. A product shot stays whole on a plain ground with air around it; only a mood photograph fills the frame ([[authentic-product-representation]]).

### Structured Data (JSON-LD)
Machine-readable content enables rich search results.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Product Name",
  "description": "Product description",
  "image": "https://example.com/product.jpg",
  "offers": {
    "@type": "Offer",
    "price": "49.00",
    "priceCurrency": "EUR"
  }
}
</script>
```

**State only what the record holds.** Leave a property out when the source is silent; a brand or price that fits most of the catalogue is a false statement on the exceptions. A missing price has a cost too: Google shows a product rich result only with an offer, a review or a rating, so get the price into the server response rather than guess it.

Common types: `Product`, `Article`, `BreadcrumbList`, `FAQPage`, `Organization`, `SiteLinksSearchBox`.

---

## Progressive Enhancement

Build in layers. The core content and function must work without JavaScript. Enhance with CSS. Enhance further with JS.

```
Layer 1: HTML — content is readable, links work, forms submit
Layer 2: CSS  — layout, typography, visual design
Layer 3: JS   — interactivity, animations, dynamic content
```

**In practice:**
- Forms must submit via native `<form action>` without JS — JS can intercept and enhance with fetch
- Navigation links must be real `<a href>` — JS can add transitions
- Content must be in the HTML — JS can enhance with lazy-load or personalisation
- Images must have `src` — JS can add lazy loading via `loading="lazy"` (now native)

---

## SPA Considerations

Single-page applications break browser defaults that SEO and accessibility depend on. Fix them explicitly.

### Server-side rendering or static generation
Client-rendered HTML is not reliably indexed by search engines. Use SSR (Next.js, Nuxt, SvelteKit) or static generation for any content that needs to be found.

**Check the server response, not the rendered page.** Read the HTML as sent, before any script runs, and look for the text, the price and availability, and every link as an `<a>` with its `href` filled in. A card whose address arrives after hydration is not a link to a reader that runs no scripts, and the page behind it is reachable through the sitemap alone.

### Title and meta updates
Update `document.title` and meta tags on every route change. Use the framework's `<Head>` component or equivalent.

In an application, order the title from the most specific context to the application name: `#1042 · Orders | App`. The separators are the project's choice, but use them consistently and keep the application name last. Tabs truncate from the end, so a title that starts with the section name makes every open record read the same; a static app-wide title does the same to history and bookmarks. Feed the navigation label and the title from one source so they cannot drift.

### Focus management
On route change, move focus to the new page's `<h1>` or `<main>` — screen readers do not detect SPA navigation automatically.

```js
// After route change
document.querySelector('h1')?.focus();
```

### Scroll restoration
Restore scroll position to top on navigation, or to the saved position on back navigation. Browser default scroll restoration is disabled in SPAs.

### History API
Use `pushState` / `replaceState` so back/forward navigation and bookmarking work correctly.

---

## Device Capabilities and User Context

Design and code should adapt to what the device and user can actually do.

### Client-side storage as a personalization tool
`localStorage`, `sessionStorage`, and other browser capabilities (cookies, IndexedDB, media/permission queries) are legitimate tools for tailoring the experience — last view mode, chosen locale, a dismissed banner, an in-progress draft, a returning user's context.

Guardrails:
- **Personalise from real understanding, not a guess.** What to persist and pre-fill safely usually needs customer testing — a wrong assumption in stored state is worse than a neutral default.
- **Scope and consent.** `sessionStorage` for one session, `localStorage` across sessions; never store anything sensitive client-side; honour consent.
- **Re-validate every 2–3 years.** Needs drift; a personalization that fit at launch becomes friction. Revisit, ideally with fresh testing.

### Input method detection
```css
@media (hover: hover) {
  /* hover states — mouse or trackpad */
  .btn:hover { background: var(--color-primary-hover); }
}

@media (hover: none) {
  /* touch device — no hover, larger targets */
  .btn { min-height: 44px; }
}
```

### Pointer precision
```css
@media (pointer: coarse) {
  /* fat-finger touch — increase target sizes */
  .interactive { min-height: 44px; min-width: 44px; }
}

@media (pointer: fine) {
  /* mouse — precise, can use smaller targets */
}
```

Pointer precision can select a default behaviour, not only target size. Read the same query from JavaScript with `matchMedia('(pointer: fine)')`, but use each event's `pointerType` when the interaction model differs: a click that toggles and a pointer that pans on a mouse, pinch and double tap on touch. Never infer input type from viewport width; hybrid devices break the guess. See [[modal-and-overlay-patterns]] for the image-zoom case.

### Network conditions
```html
<!-- Lazy load images below the fold -->
<img src="product.jpg" loading="lazy" alt="...">

<!-- Serve modern formats with fallback -->
<picture>
  <source srcset="image.avif" type="image/avif">
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="...">
</picture>
```

### User preferences
```css
@media (prefers-reduced-motion: reduce) { /* disable animations */ }
@media (prefers-color-scheme: dark)     { /* dark mode tokens */ }
@media (prefers-contrast: more)         { /* increase contrast */ }
@media (forced-colors: active)          { /* Windows high contrast mode */ }
```

---

## Review Checklist

- [ ] With styles off, does the page still read in the right order, with its hierarchy intact?
- [ ] Do elements take their look from design system roles named by purpose, not from raw values or names of looks?
- [ ] One `<h1>` per page, headings form a logical outline
- [ ] Heading level set by the outline, size by a class
- [ ] Each `<section>` meant as a landmark named by its visible heading, every `<nav>` labelled when there are several
- [ ] Server response, before scripts, holds the text, prices and links with their `href`
- [ ] Semantic elements used: `<main>`, `<nav>`, `<header>`, `<footer>`, `<article>`, `<section>`
- [ ] Small muted text styled by a class; `<time datetime>` for dates, `<small>` only for side comments, hints tied to their field
- [ ] Every `<img>` has a meaningful `alt` or `alt=""` for decorative images
- [ ] On public pages, `<title>` is unique, 50–60 characters, keyword-first
- [ ] App routes set the title most specific first, with the application name last
- [ ] `<meta name="description">` present and 120–160 characters
- [ ] Open Graph tags present on all shareable pages
- [ ] OG image captured from the page hero, legible at half size, never stretched
- [ ] `<link rel="canonical">` on pages accessible via multiple URLs
- [ ] Structured data (JSON-LD) on product, article, and FAQ pages, stating only what the record holds
- [ ] Sitemap lists only canonical addresses of public pages that answer 200, with `lastmod` from each page's own content
- [ ] Cart, sign-in, admin and preview pages send `X-Robots-Tag: noindex`
- [ ] Published slugs unchanged, or redirected with a 301
- [ ] Forms work without JavaScript
- [ ] SPA updates `document.title` and meta tags on route change
- [ ] SPA moves focus on route change
- [ ] Hover states scoped to `@media (hover: hover)`
- [ ] Touch targets ≥ 44px on `@media (pointer: coarse)`
- [ ] Images use `loading="lazy"` below the fold
- [ ] `prefers-reduced-motion` respected
