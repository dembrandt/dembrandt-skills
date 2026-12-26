---
name: wcag-accessibility
description: WCAG 2.2 AA as the default bar, and what the European Accessibility Act does and does not cover. Use when designing, building or reviewing any user-facing interface for accessibility.
metadata:
  priority: 9
  docs:
    - "https://www.w3.org/TR/WCAG22/"
    - "https://www.etsi.org/deliver/etsi_en/301500_302000/301549/03.02.01_60/en_301549v030201p.pdf"
  pathPatterns:
    - "**/*.tsx"
    - "**/*.jsx"
    - "**/*.vue"
    - "**/*.svelte"
    - "**/*.html"
    - "**/*.css"
    - "**/*.scss"
    - "components/**"
    - "src/components/**"
    - "design-system/**"
  promptSignals:
    phrases:
      - "accessibility"
      - "wcag"
      - "a11y"
      - "contrast"
      - "contrast ratio"
      - "screen reader"
      - "aria"
      - "focus"
      - "focus visible"
      - "keyboard navigation"
      - "keyboard"
      - "colour blind"
retrieval:
  aliases:
    - wcag
    - accessibility
    - a11y
    - EN 301 549
    - European Accessibility Act
    - contrast
    - screen reader
    - aria
  intents:
    - check accessibility compliance
    - fix contrast ratio
    - add keyboard navigation
    - make component screen-reader friendly
    - meet EU accessibility requirements
  examples:
    - is this colour contrast accessible
    - make this component keyboard navigable
    - check this UI against WCAG
    - does this meet EU accessibility standards
---

# WCAG Accessibility

## The Standard

**Default: always build to WCAG 2.2 AA.** This is the bar of this skill, whether or not a law asks for it. Deviating requires explicit, documented justification; the one deviation this skill describes is A Deliberate Contrast Exception, below. Do not skip accessibility requirements because of timeline pressure or design preference.

WCAG 2.2 AA organises requirements under four principles: **Perceivable, Operable, Understandable, Robust**.

### What the Law Covers

- **The European Accessibility Act covers a list, not every digital product.** Directive (EU) 2019/882 applies to named products, and to named services provided to consumers after 28 June 2025. Among the services are e-commerce, consumer banking, e-books and electronic communications.
- **There are exceptions.** Microenterprises providing services are exempt, some older content is left out, and there are transition periods. National law and public sector rules may add to it.
- **EN 301 549 is a standard, not the law.** It is a way to show conformity. V3.2.1 builds on WCAG 2.1 AA, and V4.1.1, published in September 2026, on WCAG 2.2 AA. Before naming a version in a conformance claim, check which one the Official Journal cites, and under which directive. A citation under the Web Accessibility Directive, which covers the public sector, is not one under this Act.
- **Following this skill is not a certificate or legal advice.** Never tell a user that their product complies with the law. Say what was tested, what failed, and that whether the Act applies is a question for their lawyer.

---

## Perceivable

Users must be able to perceive all content and UI components.

### Colour Contrast
| Context | Minimum ratio | Enhanced (AAA) |
|---|---|---|
| Normal text (< 18pt / < 14pt bold) | **4.5 : 1** | 7 : 1 |
| Large text (≥ 18pt / ≥ 14pt bold) | **3 : 1** | 4.5 : 1 |
| UI components and graphical objects | **3 : 1** | — |

> **Check contrast on the real rendered page, not the spec (dembrandt engine, optional).** Design-time swatches lie once real text lands on real backgrounds. `get_findings` / `render_report` run against the live DOM and surface the actual failing text/background pairs with their measured ratios — a fast way to catch the combinations a static palette review misses. The ratio is taken from the background colour alone, so text over an image or gradient still needs a check by eye. See [`extract-design-from-website`](../extract-design-from-website/SKILL.md).

**Disabled elements are exempt.** WCAG explicitly excludes inactive UI components from contrast requirements (WCAG 1.4.3 exception). A disabled button may use low-contrast text — this is intentional and correct, as it communicates the unavailable state.

Do not use colour as the only means of conveying information (e.g. a red border alone to indicate an error — add an icon or text label).

**Weight is part of legibility, and the ratio cannot see it.** The contrast formula measures ink colour against background colour and nothing else. It scores a hairline and a heavy weight identically at the same hue, while perceived legibility is the product of both. So the palette's faintest legible colour and the type scale's lightest weight must not land on the same text: a muted or secondary token, the one carrying captions, labels and helper text, takes a weight of at least 500 wherever the body default reads as regular or light. *That floor is a house rule, not a WCAG requirement.* The standard has nothing to say about weight, which is exactly why the failure gets through the audit. The same physics on dark surfaces is in [[color-mode-and-theme]]. A muted colour is already the palette's least assertive choice, and pairing it with the lightest weight compounds two decisions that both mean *recede*. The result at caption sizes is text a reader has to work at consciously, while the audit reports a pass.

### Text Alternatives
- Every meaningful image needs `alt` text describing its content or function
- Decorative images use `alt=""` so screen readers skip them
- Icons used as buttons need an accessible label: `aria-label` or visually hidden text
- Charts and data visualisations need a text summary or data table alternative

### Captions and Transcripts
- Video content needs captions
- Audio-only content needs a transcript

---

## Operable

Users must be able to operate all UI components.

### Keyboard Navigation
All interactive elements must be reachable and operable by keyboard alone.

- Every button, link, input, and control must receive focus via Tab
- Focus order must follow the visual reading order of the page
- No keyboard traps — users must be able to navigate away from any component
- Modal dialogs must trap focus inside while open, and return focus to the trigger element on close

### Focus Visibility
A visible focus indicator is required on every interactive element (WCAG 2.2 strengthens focus visibility requirements).

```css
/* Minimum: do not remove focus outline without a replacement */
:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}
```

Never use `outline: none` without providing a custom focus style. The focus ring is not a design problem to eliminate — it is a navigation tool.

**Replace the outline by hiding it, not removing it.** When a custom ring (often a `box-shadow`) takes over, set `outline: 2px solid transparent` instead of `outline: none`. Forced-colours and high-contrast modes repaint a transparent outline in a visible system colour, but they do not paint box-shadows, so a removed outline leaves those users with no focus at all. Normal mode looks identical either way, which is why the bug survives review. Check what a framework's "no outline" utility actually emits.

### Touch Target Size
Interactive elements on touch devices must be at least **24×24px** (WCAG 2.2) — **44×44px** is the recommended comfortable minimum (Apple HIG, Material Design). Small icon buttons need padding to reach this size even if the visual icon is smaller.

### Dragging
Every drag has another route to the same result: one that works by clicking or tapping without dragging (WCAG 2.5.7), and one that works from the keyboard (2.1.1). The exception is input where the path itself matters, such as freehand drawing.

- A board card has "Move to…" in its menu, with the keyboard shortcut shown beside it. An open record has its own Move button.
- Reordering has "Move up" and "Move down". Resizing has a width field.
- Escape during a drag puts the item back.

### No Seizure Triggers
Nothing on screen should flash more than 3 times per second.

### Skip Links
Pages with repeated navigation must provide a "Skip to main content" link as the first focusable element, so keyboard users can bypass navigation on every page.

---

## Understandable

Users must be able to understand the content and how the UI works.

### Language
- Set `lang` attribute on the `<html>` element: `<html lang="fi">` or `<html lang="en">`
- Mark inline content in a different language with `lang` on that element

### Labels and Instructions
- Every form input must have a visible label — not just a placeholder (placeholders disappear on input)
- Required fields must be indicated — do not rely on colour alone; add an asterisk and a legend
- Error messages must be associated with their input via `aria-describedby`

### Predictability
- Components that look the same must behave the same (see Consistency and Standards)
- Navigation must appear in the same location across pages
- Opening a new tab or window must be communicated in advance

### Error Identification
- Form validation errors must identify which field failed
- Errors must be described in text — not only by colour or icon

---

## Robust

Content must be interpreted reliably by assistive technologies.

### Semantic HTML
Use the correct HTML element for the job. Semantics convey role, state, and structure to screen readers for free.

```html
<!-- Correct -->
<button>Save</button>
<nav aria-label="Main navigation">...</nav>
<h1>Page title</h1>

<!-- Wrong — requires manual ARIA to replicate what the element provides natively -->
<div onclick="save()">Save</div>
<div class="nav">...</div>
<div class="heading">Page title</div>
```

### ARIA — Use Sparingly
ARIA supplements HTML semantics where native elements fall short. It does not fix broken HTML.

**Rule: no ARIA is better than incorrect ARIA.** Incorrect ARIA actively breaks screen reader output.

Required patterns:
- `aria-label` or `aria-labelledby` for components with no visible text label
- `aria-expanded` on toggles, accordions, and dropdowns
- `aria-live` regions for dynamic content updates (toast notifications, search results)
- `role="dialog"` with `aria-modal="true"` on modal overlays
- `aria-current="page"` on the active navigation item

### Status Messages
Dynamic updates (success toasts, loading states, error counts) must be announced to screen readers via `aria-live` or `role="status"` — they will not be announced automatically unless the focused element changes.

---

## The Disabled Element Exception

WCAG 1.4.3 explicitly states: *"Text or images of text that are part of an inactive user interface component… have no contrast requirement."*

This means:
- Disabled buttons, inputs, and links **may** use low-contrast text and colours
- The visual dimming of disabled states is both correct and compliant
- Do not add artificial contrast to disabled elements — the reduced contrast communicates "this is unavailable"

---

## A Deliberate Contrast Exception

A design system may name one or two text styles that are meant to go unnoticed and sit slightly below 4.5:1. Follow such an exception; never add one.

- It never goes below 3:1.
- It never covers what the user needs to proceed: prices, errors, instructions, fields, buttons or focus.
- Try weight, position and a lighter grey that still passes first. `#767676` on white is quiet and meets 4.5:1.
- WCAG has no such exception. The text fails AA, so do not claim conformance for the page, and treat it as a legal risk where the EAA applies.

---

## What a Tool Can Test and What It Cannot

An automated pass is not an accessibility pass. Report the two parts separately, and list what was not tested.

| A tool can test (axe, Lighthouse) | Needs a check by hand |
|---|---|
| Contrast of text on a plain background; dembrandt measures this one too | Text over images and gradients, and 3:1 for borders, icons and focus rings |
| A missing `alt`, label or `lang` | Whether the alt text or label says the right thing |
| Invalid or conflicting ARIA | What a screen reader actually announces |
| Focusable elements without a name | Whether focus order follows the task, and focus never gets lost |
| Targets against the 24×24px minimum | Whether touch targets reach 44×44px |
| | Whether every action works without a mouse and without dragging |

An agent with a browser can do the keyboard and focus checks itself, and says that it did. What a screen reader really says, and whether a text means the right thing to its users, need a person.

---

## Review Checklist

| Area | Check |
|---|---|
| Contrast | All active text ≥ 4.5:1 (normal) or 3:1 (large/UI), apart from an exception named in the design system |
| Contrast | Any deliberate exception is named in the design system, at least 3:1, reported as an AA failure |
| Dragging | Every drag also works by clicking or tapping, and by keyboard |
| Contrast | Disabled elements exempt — intentionally low contrast is fine |
| Colour | Colour is never the only information carrier |
| Keyboard | All interactive elements reachable and operable by keyboard |
| Focus | Visible focus indicator on every interactive element |
| Focus | Custom rings keep a transparent outline for forced-colours mode, never `outline: none` |
| Touch | Interactive targets ≥ 44×44px on touch surfaces |
| Labels | Every input has a visible label (not just placeholder) |
| Errors | Validation errors identify the field and describe the problem in text |
| HTML | Semantic elements used correctly; ARIA only where needed |
| Language | `lang` attribute set on `<html>` |
| Skip link | "Skip to main content" as first focusable element |
| Live regions | Dynamic updates announced via `aria-live` or `role="status"` |
