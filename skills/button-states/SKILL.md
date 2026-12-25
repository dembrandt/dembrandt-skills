---
name: button-states
description: Rest, hover, active, focus, disabled and loading states, derived from the base colour. Use when designing buttons, links, inputs or any clickable component.
metadata:
  priority: 8
  pathPatterns:
    - "components/**"
    - "src/components/**"
    - "**/*.css"
    - "**/*.scss"
    - "**/tokens/**"
    - "**/*.tsx"
    - "**/*.jsx"
    - "design-system/**"
  promptSignals:
    phrases:
      - "hover state"
      - "active state"
      - "focus state"
      - "disabled"
      - "button states"
      - "interactive states"
      - "loading state"
      - "pressed"
retrieval:
  aliases:
    - button states
    - hover state
    - interactive states
    - focus ring
    - disabled state
    - loading button
  intents:
    - design button states
    - add hover and active states
    - style focus ring
    - handle disabled state
    - add loading state to button
  examples:
    - what colour should the hover state be
    - design all states for this button
    - how do I show a loading state on a button
    - make the focus ring visible
---

# Button and Interactive Element States

Every interactive component must have a complete, visually distinct state for each interaction mode. Missing or ambiguous states make the UI feel unfinished and reduce user confidence.

## The Six States

| State | Trigger | Visual signal |
|---|---|---|
| **Rest** | Default | Base colour, cursor: pointer |
| **Hover** | Mouse over | Slightly darker, subtle background shift |
| **Active / Pressed** | Mouse down / tap | Noticeably darker |
| **Focus** | Keyboard navigation | Visible focus ring, no change to fill |
| **Disabled** | Not available | Low contrast, cursor: not-allowed, cannot be activated, says why |
| **Loading** | Async action in progress | Spinner or pulse, non-interactive |

## Deriving State Colours Algorithmically

State colours are not chosen independently — they are derived from the base colour by adjusting lightness in HSL. This guarantees coherence across the entire palette.

```
base:     hsl(H, S%, L%)
hover:    hsl(H, S%, L% - 8%)    ← darken 8%
active:   hsl(H, S%, L% - 14%)   ← darken 14%
```

### Example: primary button `#635BFF` (hsl 243, 100%, 68%)

```css
.btn-primary {
  background: hsl(243, 100%, 68%);       /* rest    #635BFF */
}
.btn-primary:hover {
  background: hsl(243, 100%, 60%);       /* hover   #4A40FF */
}
.btn-primary:active {
  background: hsl(243, 100%, 54%);       /* active  #3429FF */
}
```

For light buttons on dark backgrounds, invert the logic — lighten on hover instead of darkening.

### Secondary / outlined buttons

```css
.btn-secondary {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text);
}
.btn-secondary:hover {
  background: var(--color-grey-100);     /* subtle fill */
  border-color: var(--color-grey-300);
}
.btn-secondary:active {
  background: var(--color-grey-200);
}
```

## The Primary Fill Is Chosen per Background

A brand's main action is often not one colour. The bright brand colour carries it on white, a dark variant of the same hue on a light brand tint, black or white on photos and dark sections. Define the primary button as one role with a fill per surface it sits on, each with its own derived states and a contrast check, rather than forcing one fill onto every background. A near-black or desaturated colour of the brand hue is a variant in the brand family, not neutral ink.

## Focus State

Focus is a keyboard navigation requirement (WCAG 2.2). It must be visible and must not rely on the hover style alone — keyboard users do not trigger hover.

```css
.btn:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}
```

- Use `outline`, not `box-shadow`, for focus rings — `outline` respects `border-radius` in modern browsers and does not affect layout
- `outline-offset: 2–4px` gives the ring breathing room from the component edge
- Never use `outline: none` without a replacement focus style

## Disabled State

```css
.btn:disabled,
.btn[aria-disabled="true"] {
  opacity: 0.4;
  cursor: not-allowed;
}
.btn:disabled { pointer-events: none; }
```

An `aria-disabled` button still receives the pointer, so exclude it from the hover and active rules, or it darkens as if it worked.

**Fade the step the user is heading for, grey out the rest.** When the button is a required and wanted step of the journey, such as Save, Continue or Pay, it keeps its own colour, faded as above, so it reads as "next, once this is filled in". Any other filled button that must stay visible, such as one blocked by the user's role, turns neutral: `--color-grey-200` behind `--color-grey-500`, no opacity. A tint there would promise something the user is not about to get. Each needs its reason beside it.

- Disabled elements are exempt from WCAG contrast requirements — low opacity is correct and intentional
- Use `pointer-events: none` on native `disabled` only. A control that explains itself on hover needs its pointer events
- Do not change the shape or size of a disabled button — only colour and cursor change

### Hide or Disable

Show the actions that work now and hide the rest. Keep an unavailable action visible, disabled and with a reason, when it is:

- the primary action or a purchase, because it is the state the user is working towards
- the step forward in a short form or wizard with required fields missing ([[form-design]])
- in a toolbar, where buttons that come and go move the others under the cursor
- blocked by the user's role in an internal tool ([[ui-context-and-scope]])

The reason says how to proceed: "Add a delivery address to continue", not "Not available". Put it in text beside the control. If it is a tooltip, use `aria-disabled="true"` and block the action in the handler, since native `disabled` takes no keyboard focus. Touch has no hover, so there the text is always visible.

## Loading State

When a button triggers an async action, acknowledge the press within about 100 ms, replace the label with a spinner or a busy label of the same width, and prevent re-submission ([[loading-states-and-perceived-performance]]).

```css
.btn--loading {
  pointer-events: none;
  opacity: 0.7;
}
```

**The cursor does not change while loading.** It signals affordance, not progress: the arrow for ordinary content, `pointer` for something you can act on. Progress belongs to the element and the loading region, which the user is already looking at, rather than to wherever the mouse happens to rest. `cursor: wait` is also inert next to `pointer-events: none`, so the rule reads as deliberate while doing nothing.

- Keep the button width stable during loading — avoid layout shift when label is replaced by spinner
- `pointer-events` stops the mouse only. Ignore repeat activation in the handler too, or Enter submits twice
- Return to rest state on completion (success or error)
- For long-running operations, pair with a status message — a spinner alone does not tell the user what is happening

## The Active State Is the First Answer

The active state tells the user the press landed, before any request starts. Every clickable element has one, with a colour change clear enough to see without the scale. The loading state follows it with no return to rest in between. Pressing Enter does not reliably trigger `:active`, so the loading state has to appear at once for keyboard users.

## Scale on Active (Optional)

A subtle scale-down on press adds physical feedback — borrowed from Disney's squash principle. On consumer sites the brand decides whether it fits, and games may go further. In enterprise tools and dashboards a button never changes size ([[micro-interactions]]).

```css
.btn:active {
  transform: scale(0.97);
  transition: transform 80ms ease-out;
}
```

Keep the scale value between `0.95–0.98`. Below `0.95` feels like the button is breaking.

## Complete Button CSS Reference

```css
.btn {
  cursor: pointer;
  background: var(--color-primary);
  color: white;
  border-radius: var(--radius-button);
  padding: var(--component-padding-y-md) var(--component-padding-x-md);
  min-height: var(--component-height-md);
  border: 1px solid transparent;
  transition: background 120ms ease-out, transform 80ms ease-out;
}

.btn:hover:not([aria-disabled="true"])  { background: var(--color-primary-hover); }
.btn:active:not([aria-disabled="true"]) { background: var(--color-primary-active); }
.btn:focus-visible   { outline: 2px solid var(--color-primary); outline-offset: 3px; }
.btn:disabled,
.btn[aria-disabled="true"] { opacity: 0.4; cursor: not-allowed; }
.btn:disabled        { pointer-events: none; }
.btn.btn--loading    { opacity: 0.7; pointer-events: none; }
```

## Review Checklist

- [ ] Does every interactive element have all six states defined?
- [ ] Does the primary button have a defined fill for each surface it sits on, each passing contrast?
- [ ] Does the active state show at once on press, and pass straight into loading?
- [ ] Are hover and active colours derived from the base by lightness adjustment (not chosen arbitrarily)?
- [ ] Is focus state visible and using `outline` (not removed)?
- [ ] Is a disabled button faded in its own colour when it is the next step of the journey, neutral grey otherwise, with `cursor: not-allowed`?
- [ ] Does every disabled control say how to enable it, by keyboard and touch too?
- [ ] Does loading state prevent re-submission?
- [ ] Are transition durations 80–150ms — not instant, not slow?
- [ ] Does `cursor: pointer` appear on all interactive elements at rest?
- [ ] Does the cursor stay unchanged while an action runs, with progress shown by the element itself?
