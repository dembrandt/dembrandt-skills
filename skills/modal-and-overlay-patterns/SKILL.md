---
name: modal-and-overlay-patterns
description: Modals, drawers, bottom sheets and popovers, each with its scope and blocking level. Use when designing dialogs, confirmations, side panels or action sheets.
metadata:
  priority: 7
  pathPatterns:
    - "components/**"
    - "src/components/**"
    - "**/*.tsx"
    - "**/*.jsx"
    - "design-system/**"
    - "ui/**"
  promptSignals:
    phrases:
      - "modal"
      - "dialog"
      - "drawer"
      - "overlay"
      - "popover"
      - "bottom sheet"
      - "sheet"
      - "action sheet"
      - "side panel"
      - "mobile menu"
      - "full-screen menu"
      - "lightbox"
      - "image zoom"
      - "media viewer"
      - "confirm"
      - "confirmation dialog"
retrieval:
  aliases:
    - modal dialog
    - overlay pattern
    - drawer panel
    - bottom sheet
    - popover
    - confirmation dialog
    - side panel
    - action sheet
  intents:
    - design a modal dialog
    - add a confirmation prompt
    - build a side drawer
    - choose between modal and drawer
    - design a bottom sheet for mobile
    - add a popover for contextual info
    - design an image lightbox with zoom
  examples:
    - add a confirm dialog before deleting
    - should this be a modal or a drawer
    - design a side panel for editing details
    - add a popover to explain this field
---

# Modal and Overlay Patterns

Overlays appear above the main content layer. They range from lightweight popovers (non-blocking, anchored to a trigger) to full blocking modals (require a user response before the app continues). Choosing the right overlay type for the task prevents unnecessary interruption and keeps the user oriented.

---

## The Overlay Hierarchy

Choose the lightest type that satisfies the task. Heavier overlays carry higher cognitive cost.

| Type | Blocks background | Anchored to trigger | Typical content | Dismiss with |
|---|---|---|---|---|
| **Tooltip** | No | Yes | 1–2 lines of explanatory text | Cursor leave / focus out |
| **Popover** | No | Yes | Short interactive content: a form field, a picker, a small list | Click outside, Escape, explicit close |
| **Dropdown / Menu** | No | Yes | List of actions or options | Click outside, Escape, selection |
| **Bottom sheet** (mobile) | Partial (dimmed) | No | Actions or content on small screens | Swipe down, tap scrim, Escape |
| **Drawer / Side panel** | Partial (dimmed) | No | Secondary editing, detail views, long forms | Escape, explicit close; optionally click scrim |
| **Dialog / Modal** | Yes (full scrim) | No | Blocking task: confirm action, fill required form | Escape, explicit button |
| **Full-screen overlay** | Yes (complete) | No | Immersive task: media viewer, complex configuration | Escape, explicit close |

**Decision rule:** If the user can continue using the rest of the app while the overlay is open, use a non-blocking type (drawer, popover). If the app must wait for the user's response, use a modal.

---

## One Shell for the Whole Family

Tooltip, popover, drawer, bottom sheet and dialog are one family, not five components. They share a single shell: the same raised surface, one hairline border, one corner radius, and a shadow that grows with modality. The ones that carry a header and footer share what sits inside: a title that names the object, a hairline under the header, and one footer order used everywhere. Only size, anchoring (arrow or centred) and blocking change between them.

When each overlay is styled on its own, the user meets several dialects of the same message: different radii, button orders and confirm labels. Each one costs a moment of re-learning and makes a destructive confirm easier to misread. One shell is also one code primitive and one design-tool family, so a fix lands everywhere.

**Audit before adding.** List every floating surface in the product and the tokens it uses. Extract the shell into one primitive and build each overlay type on it. The usual find is a confirm popover and a dialog that disagree on footer order, or a dialog header still carrying a heavy rule the rest of the UI has dropped.

**The arrow follows the side the layer opened on.** After a flip near the screen edge, a popover arrow or submenu chevron set to the preferred side points away from the content. Take the direction from the final position. When only the layer knows its final side, pass that side to the trigger.

---

## Tooltip

A tooltip appears on hover or keyboard focus and disappears when the trigger loses focus. It is purely informational — no interactive elements inside.

- Content: one short sentence, label, or keyboard shortcut. Never put a link or button inside a tooltip.
- Delay: 300–400ms on hover; no delay on keyboard focus.
- Position: prefer above the trigger; auto-flip when viewport edge is near.
- ARIA: `role="tooltip"` on the element; `aria-describedby` on the trigger pointing to the tooltip id.

---

## Popover

A popover is anchored to a trigger but contains interactive content — a colour picker, a date range selector, a small form, a list of filters. Unlike a tooltip, it stays open while the user interacts.

- Max width: 280–360px. For larger content, use a drawer.
- Position: anchored to the trigger; auto-flip to stay in viewport.
- Dismiss: click outside, Escape key, or explicit close button when the content is long.
- Focus: move focus into the popover when it opens; return focus to the trigger on close.
- ARIA: `role="dialog"` (if interactive) or `role="listbox"` (if a list); `aria-haspopup` on the trigger.

---

## Dropdown and Menu

A dropdown lists selectable options or actions anchored to a trigger button. It is the lightest interactive overlay.

- Separate **select dropdowns** (the user picks one value that persists) from **action menus** (the user triggers an action that doesn't persist as a value).
- Width: at least as wide as the trigger; cap at 280px.
- Long lists: add a search input at the top when there are more than 8–10 items, and keep it in place while the list scrolls.
- A list never runs off the screen. It may extend past the edge of its dialog, and opens upward when there is no room below. Cap its height to the space available and scroll the list itself, with a shadow or fade at the edge that hides more ([[scroll-areas]]).
- Keyboard: `↑`/`↓` to move between items, keeping the active one in view, `Enter` to select, `Escape` to close.

**A full-screen menu under a sticky header.** `backdrop-filter`, `filter` and `transform` make an element the containing block for its fixed descendants, so a `position: fixed` menu inside a blurred header is sized to the header and clipped. Anchor the menu to the header with `position: absolute; top: 100%` and a height of `100dvh` minus the header, or render it outside that ancestor. Escape closes it. While it is open, make the header opaque, lock page scroll, show a close mark and set `aria-expanded` on the trigger. Manage focus as for any overlay (see Focus Management): move it into the menu on open, keep `Tab` within the menu and its close mark, and return it to the trigger on close. Close on Escape and when the viewport grows past the breakpoint that hides the trigger.

---

## Bottom Sheet (Mobile)

On small screens, a bottom sheet replaces modals and popovers. It slides up from the bottom edge and feels native to touch devices.

- **Peek height:** Show a small portion of the sheet first (a handle + title), let the user drag to expand.
- **Full-height:** For longer content or forms that need the full viewport.
- Dismiss: swipe down, tap the scrim, or press Escape. A sheet that confirms something destructive follows the dismiss table below: no swipe, no scrim tap.
- Do not centre dialogs on mobile — use a bottom sheet instead (centred modals are too small and hard to reach).
- ARIA: treat as `role="dialog"` with the same focus management as a modal.

---

## Drawer / Side Panel

A drawer slides in from the left or right and partially covers the main content. Use it for secondary editing tasks, detail views, or settings that the user might refer back to while using the main content.

- **Right drawer:** Detail view, editing form, filter/sort panel. Most common.
- **Left drawer:** Navigation on mobile (hamburger menu pattern).
- Width: 320–480px on desktop. Full-width on mobile (effectively a bottom sheet or full-screen overlay instead).
- Scrim: a semi-transparent backdrop (`rgba(0,0,0,0.4)`) behind the drawer dims the main content.
- Dismiss: Escape key, explicit close button. Clicking the scrim is optional — avoid it when the drawer contains an unsaved form.
- Do not use a drawer when the task is blocking (e.g. a required decision). Use a modal instead.
- ARIA: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to the drawer title.
- A side panel used together with the page has no scrim, no focus trap and no `aria-modal`. It is a labelled region the user can move in and out of.

---

## Modal / Dialog

A modal blocks the entire UI with a full scrim. Use it only when the app genuinely cannot continue without the user's response.

### When to use a modal

- Confirming an unrecoverable, wide-scope or bulk action ([[notifications-and-recovery]])
- A required form that must be submitted before continuing
- An error or warning that requires the user's acknowledgement

### When not to use a modal

- Displaying information the user can read at their leisure → use an inline notice or notification
- A task the user might want to do alongside the main content → use a drawer
- A large form with many fields → use a dedicated page or a drawer

### The tab-close case
`beforeunload` shows the browser's own generic dialog and nothing else. No script runs and no custom markup paints between that dialog and the unload. Do not design a "rate before you leave" or "review your changes" flow around it. Gate on actions the app controls (close button, route change, new search) and treat tab close as an escape hatch.

### Anatomy

```
┌──────────────────────────────────┐
│  Title                      [✕]  │  ← Header: title + close button
├──────────────────────────────────┤
│                                  │
│  Body content                    │  ← Content: scrolls if needed
│  (description, form, media)      │
│                                  │
├──────────────────────────────────┤
│               [Cancel]  [Confirm]│  ← Footer: actions, right-aligned
└──────────────────────────────────┘
```

### Sizing

| Size | Width | Use for |
|---|---|---|
| Small | 360px | Short confirmations, single-field prompts |
| Medium | 480px | Standard dialogs, short forms |
| Large | 640px | Multi-field forms, richer content |
| Full-screen | 100% viewport | Immersive tasks; use sparingly |

Content that overflows the modal height should scroll within the **body area only** — the header and footer must remain visible.

**A mobile-first dialog gets its own desktop layout.** A phone-width card centred on a large screen reads cramped and unfinished: options wrap into one narrow column and targets sit closer than the space allows. Give the desktop breakpoint its own width, column count and spacing while mobile keeps the original.

**Two or three sub-choices per option go inline.** When every option in a picker offers only a couple of second-level choices, render them as always-visible links under the option. An accordion or a second dialog costs a click and hides what is available, and a separate selector for the second dimension lets the user pick combinations that do not exist.

### Dismiss behaviour

| Trigger | Allowed for non-destructive? | Allowed for destructive? |
|---|---|---|
| `Escape` key | Yes | Yes — it does exactly what Cancel does |
| Click outside scrim | Yes (optional) | No — too easy to dismiss accidentally |
| Close button (✕) | Yes | Yes |
| Cancel button | Yes | Yes |

For destructive or irreversible actions, disable click-outside dismissal only. Escape closes the dialog and changes nothing. Enter activates the focused control, so focus never starts on the destructive button.

### Stacking modals

Avoid opening a modal from inside a modal. It signals an information architecture problem — the task is likely too complex for a single dialog.

If a secondary overlay is unavoidable, use a popover anchored inside the modal rather than another full modal. Never stack two blocking scrim overlays.

---

## Lightbox / Media Viewer

A lightbox may omit a visible title and body text, but it still has interactive controls (close, paging and zoom) and must remain an accessible named dialog. The rules about scrim, dismissal, focus and text alternatives still apply; zoom and paging are the whole interaction, and they need as much design as any form.

**Open at the item that was clicked.** Every thumbnail opens the viewer at its own index, not at the first
image. Escape closes; focus lands on the close button on open and returns to the thumbnail on close.

**Two input models, chosen by pointer type, not by screen width.** `matchMedia('(pointer: fine)')` at
runtime picks the default, because a laptop with a touch screen and a tablet with a trackpad both exist.
It only reports the primary pointer, so keep both models live and let each event's `pointerType` decide.

- Fine pointer: a click toggles zoom at the pointer position. Pan either by moving the pointer (fast, but
  the image shifts whenever the user reaches for the close button) or by dragging (calmer, one more
  gesture to learn). Pick one and keep it across the product.
- Coarse pointer: pinch zooms, double tap toggles, drag pans. These are what the platform taught the user.

**Gestures alone are not enough.** Visible `+` / `−` buttons give the zoom a discoverable and keyboard
reachable path. Disable `−` at 1× and `+` at the maximum, so the buttons also tell the user where they
are. Binding the `+` / `−` keys and arrow keys for panning is a sound extension of the same rule.

**Two-tier zoom.** A click or double tap goes to a fixed detail level at the point the user touched. The
buttons step further, to a hard maximum. The levels depend on the material: for example 2× and 4× for
product photography, further for maps, scans or dense diagrams. A single jump to maximum lands the user on
a blur of pixels with no idea where they are.

**The cursor announces the next action.** Show a zoom-in cursor at 1×, a zoom-out cursor when zoomed, and
an expand cursor on the thumbnails that open the viewer. If the zoom implementation sets its own
`cursor: move` on the zoomed image, override it, or the hint changes mid-interaction.

**Separate a drag from a click.** A press that moves more than a few pixels (~5 px) before release is a
pan and must not toggle zoom on release, or every pan ends by snapping the image back to 1×.

**Zoom belongs to one image.** Reset to 1× when the user moves to the next image, and let the swipe
reach the carousel again once the image is back at 1×.

**Fixed positions for the overlay tools.** Close top-right, pager bottom-centre, zoom controls
bottom-right. Users learn these once; moving them per screen costs that learning. Keep them on the same edges on a phone, never floating mid-screen in the thumb's path over the image. A control sits either clear of the image or deliberately on it, never half over its edge, which looks like a layout accident and hides part of the subject. With room, pad the image so the tools sit in the margin at the screen edges. Edge tools on a phone sit inside the safe-area insets (`env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`, see [[sticky-and-fixed-elements]]) so a notch or home indicator never covers them.

**Announce the state.** Every icon button carries an `aria-label`. Beyond that, the accessible baseline
is the same as any dialog: expose the current scale to screen readers, in the button label ("Zoom in,
currently 2×") or with a polite live region, and respect `prefers-reduced-motion` for the zoom
transition. See [[wcag-accessibility]].

---

## Focus Management

Every overlay must manage focus correctly. Broken focus management is one of the most common accessibility failures.

### On open
1. Move focus to the first interactive element inside the overlay (usually the first field; in a destructive confirmation, Cancel or the field where the name is typed).
2. In an overlay that blocks the page (modal, bottom sheet, dimmed drawer), trap focus: `Tab` and `Shift+Tab` cycle within it, and focus cannot escape to the content behind the scrim. A popover, menu or side panel does not trap focus.

### Keys while a layer is open
Escape closes the topmost layer and nothing else. A page-level key handler checks for an open popover, menu or dialog before it acts, so closing a date picker never throws the user out of the record they are editing. Navigation keys do not reach the page under an open layer. A side panel used together with the page is not such a layer: page keys keep working while focus is outside it.

### On close
Return focus to the element that triggered the overlay. If the trigger no longer exists (the element was deleted), move focus to a logical nearby element.

### Implementation note
Use a focus trap library or the native `<dialog>` element, which handles trapping natively in modern browsers. Rolling a manual focus trap is error-prone.

---

## ARIA for Modals and Drawers

```html
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
>
  <h2 id="modal-title">Delete project?</h2>
  <p id="modal-description">
    This will permanently delete "Apollo" and all its data. This cannot be undone.
  </p>
  <button>Cancel</button>
  <button>Delete</button>
</div>
```

- `role="dialog"` on the container
- `aria-modal="true"` tells screen readers to ignore content behind the overlay
- `aria-labelledby` points to the dialog title's id
- `aria-describedby` points to the description's id (optional but helpful for confirmations)
- The scrim backdrop should have `aria-hidden="true"` — screen readers must not read it

---

## Destructive Confirmation Pattern

Confirmation dialogs for destructive actions must name the item and consequence. Generic "Are you sure?" dialogs don't give enough context.

**Do:**
> Delete "Apollo Project"?
> This will permanently remove all tasks, files, and history. This cannot be undone.
> [Cancel] [Delete project]

**Don't:**
> Are you sure you want to do this?
> [No] [Yes]

- The primary destructive action button uses the design system's delete colour (`--color-danger`, by default the same as `--color-error`), not `--color-primary` ([[status-colors-and-errors]]).
- Label the destructive button explicitly: "Delete project", "Remove member", "Cancel order" — not just "OK" or "Confirm".
- Cancel is always on the left (or secondary position); destructive action on the right.

## Tooltips on Packed Cells

A tooltip on one cell of a flush group opens clear of the whole group. When cells sit flush in a grid, treemap or segmented mark, position each cell's tooltip above or beside the entire group, never over a sibling: a tooltip anchored to a bottom-row cell hides the row the reader is about to point at. Make the tooltip ignore the pointer so moving to the neighbour opens the next one.

---

## Review Checklist

- [ ] Is the correct overlay type chosen for the task (tooltip / popover / menu / bottom sheet / drawer / modal)?
- [ ] Is a modal avoided when a drawer or inline pattern would suffice?
- [ ] Does the modal/drawer have a visible title, body, and clear action buttons?
- [ ] Does a long menu or select stay on screen, scroll inside itself, show that there is more, and offer search past 8–10 items?
- [ ] Does overflow content scroll within the body — with the header and footer fixed?
- [ ] Does Escape cancel every dialog, destructive ones included, and is click-outside disabled for those?
- [ ] Does focus start on Cancel or the text field in a destructive dialog, so a reflexive Enter deletes nothing?
- [ ] Does focus move into the overlay on open, and return to the trigger on close?
- [ ] Does Escape close only the topmost layer, and do page shortcuts wait while a layer is open?
- [ ] Do arrows and submenu chevrons point to the side the layer actually opened on, after a flip?
- [ ] Is focus trapped in overlays that block the page, and free to leave the ones that do not?
- [ ] Is `role="dialog"` with `aria-labelledby` set correctly, and `aria-modal="true"` only where the page is blocked?
- [ ] Does the destructive confirm dialog name the item and describe the consequence?
- [ ] Is the destructive button labelled explicitly (not "OK" or "Confirm")?
- [ ] Are stacked modals avoided?
- [ ] Is no custom UI designed around `beforeunload`?
- [ ] On mobile, are modals replaced with bottom sheets?
- [ ] Does a full-screen menu escape any `backdrop-filter`, `filter` or `transform` ancestor, lock scroll, manage focus and close on Escape and on resize past its breakpoint?
- [ ] Lightbox: does the click/pan model follow pointer type, with `+`/`−` buttons and keys beside the gestures?
- [ ] Lightbox: does the cursor say zoom-in / zoom-out, and does a pan never toggle zoom on release?
- [ ] Lightbox: does zoom reset on page change, and is the current scale exposed to screen readers?
- [ ] Lightbox: do the tools sit clear of the image or deliberately on it, never half over its edge, at the screen edges and inside the safe-area insets on a phone?
- [ ] Do tooltips on flush cells open outside the group and let the pointer pass to the neighbour?
- [ ] Do all overlays share one shell (surface, border, radius, shadow scale) and one footer order?
