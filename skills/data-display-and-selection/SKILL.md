---
name: data-display-and-selection
description: View modes, row selection, mass actions, sorting, filters, search and table patterns. Use when designing data tables, listings, file browsers or any collection.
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
      - "data table"
      - "list view"
      - "grid view"
      - "mass action"
      - "bulk action"
      - "row selection"
      - "select all"
      - "item selection"
      - "view toggle"
      - "collection"
      - "search"
      - "autocomplete"
      - "typeahead"
      - "search results"
      - "chart"
      - "infographic"
      - "metric"
retrieval:
  aliases:
    - data table
    - list view
    - grid view
    - mass actions
    - bulk actions
    - row selection
    - view modes
    - collection UI
    - search and autocomplete
    - typeahead search
    - instant search results
    - chart type choice
    - infographic colour
    - making numbers comprehensible
  intents:
    - design a data table
    - add grid and list view toggle
    - implement row selection
    - add bulk actions
    - design a product listing
    - make selection easier
    - design a search with instant results
    - choose a familiar chart type
    - present a number or metric clearly
  examples:
    - add grid and list view to this product listing
    - design row selection for this table
    - add bulk delete to this list
    - make it easier to select multiple items
    - add an autocomplete search to this app
    - what chart should I use for this trend
    - make this number easier to understand
---

# Data Display and Selection

Complex data collections — products, files, users, orders, tasks — have no single correct view. Different tasks call for different views. Browsing benefits from grid; comparing details benefits from list or table; bulk management benefits from a dense table with mass actions. Give users the choice.

---

## View Modes

Offer multiple views when the data has both visual and detailed dimensions.

| View | Best for | When to default |
|---|---|---|
| **Grid** | Visual items: products, images, files, cards | When items are visually distinct and browsing is the primary task |
| **List** | Moderate detail: tasks, emails, articles | When a key piece of text or metadata drives selection |
| **Table** | Dense data: orders, reports, user management | When multiple columns of data must be compared |

**View toggle placement:** top-right of the collection, adjacent to sort/filter controls. Use icon buttons with tooltips (`grid`, `list`, `table`). Persist the user's choice in localStorage.

```
[Filter ▾]  [Sort ▾]          [⊞ Grid]  [☰ List]  [⊟ Table]
```

On mobile, collapse to the view that works best for the content — grid for visual items, list for text. Do not offer a view toggle on small screens unless both views are genuinely usable.

### Past a Handful of Items, Cards Become a Table

A card earns its border when it is one of a few things a reader compares side by side. Repeat that border fifteen times down a page and it separates nothing: every row is boxed, so the boxes carry no information and the reader pays for them in noise.

**Past roughly six items, drop to a table.** Keep a horizontal rule between rows or stripe them, and drop the side and outer rules entirely. Vertical edges do no work in a list already bounded by the page's own column, and the eye groups by proximity and alignment long before it needs a drawn line.

**The exception is a card that contains something a row cannot.** An image, a chart, a per-item control set, a body of text that has to wrap: those keep their card at any count, because the border is holding a composition together rather than separating one line from the next. A product grid, a gallery, a set of dashboard tiles are not covered by this rule. The test is what the border encloses. If it encloses a line of text and a value, it is decoration on a table row. If it encloses a layout, it is a card.

Then give the header the emphasis the boxes were pretending to provide: a heavier weight, or a smaller size in caps with letterspacing, or a darker ground. Choose by how much the reader needs to navigate the list. A long reference table wants a header that anchors scanning; a short one can let the first column do it.

---

## Selection: Prefer Large Hit Areas

Checkboxes are small targets. Requiring users to hit a 16×16px checkbox to select a row is unnecessary friction — especially on touch devices.

**Default: the entire row or card is the selection target.**

- Click anywhere on the row → selects the row (background shifts, checkbox checks)
- The checkbox is a visual indicator of selection state, not the only way to select
- Keyboard: Space selects the focused row; Shift+click extends selection; Ctrl/Cmd+click toggles individual items

```css
.row {
  cursor: pointer;
  background: var(--color-surface);
  transition: background 100ms ease-out;
}
.row:hover {
  background: var(--color-grey-50);
}
.row.selected {
  background: var(--color-primary-subtle); /* subtle brand tint */
}
```

For cards in a grid, the entire card is the selection area — not just a checkbox in the corner.

---

## Selected State Visual Language

Selected items communicate their state through a background colour shift — not just a checkbox tick.

**Background:** `--color-primary-subtle` — the brand primary colour heavily desaturated and lightened to ~5–8% opacity. Perceptible but not jarring.

**Left border accent (optional):** A 3px left border in `--color-primary` reinforces the selected state for list and table rows.

**Checkbox:** Checked and filled with `--color-primary`. The checkbox is a secondary signal, not the primary one.

```css
.row.selected {
  background: var(--color-primary-subtle);    /* e.g. hsl(224, 21%, 94%) */
  border-left: 3px solid var(--color-primary);
}
```

**Do not** use a high-contrast or saturated background for selection — it competes with content and makes dense tables hard to read.

---

## Mass Actions

When one or more items are selected, mass actions appear. They disappear when nothing is selected.

**Placement:** A contextual toolbar that appears at the top of the collection (replacing or supplementing the standard toolbar) when selection is active.

```
[✓ 3 selected]  [Delete]  [Archive]  [Export]  [Move to ▾]  [× Clear]
```

- Lead with the selection count: "3 selected" — confirms the scope before any action
- Show only actions applicable to the selection — if some actions require a single item, disable them for multi-select and say why ([[button-states]])
- "Clear" deselects everything and dismisses the toolbar
- Destructive mass actions (Delete) always trigger a confirm dialog naming the count: "Delete 3 projects? This cannot be undone."
- **A bulk action that will skip blocked members says so with a dot.** Place a small dot in the blocked rows' warning colour after the label, like a superscript, and keep the label unchanged. The dot is not the only signal: the button's accessible name and a tooltip say how many will be skipped ("Add all, 3 will be skipped"). The rows say which and why. An asterisk promises a footnote the interface does not have and reads as "required".

**Select all:** A checkbox in the table header selects all items on the current page. A secondary action "Select all 247" extends to the full dataset.

```
[☑ Select all on page]  →  [Select all 247 results]
```

**A summary follows the working set.** On a screen for assembling something from a list, the persistent summary line (unlike the mass-action count, which scopes one action) describes what has been selected so far, labelled as such. The search result's size belongs next to the filter. A summary that counts the browse set changes with every filter edit and never shows progress.

---

## Sorting and Filtering

### Column sorting (table view)
- Click a column header to sort ascending; click again for descending; third click clears sort
- Active sort column shows a directional arrow (↑ ↓)
- Only sortable columns are clickable — non-sortable columns have no hover state on header
- **Rows with no value sort last in both directions.** Apply the direction to the values only, never to the missing-value branch, or descending puts the empty rows on top.
- **A browser sort on paged data is partial.** If the list loads in pages, sorting in the browser orders only what is loaded, and the top row may not be the largest. Sort on the server, or say on screen that the sort covers the loaded rows.

### Filters
- **Fetch parameters and result filters live in different places.** A form holds what needs a new fetch (date range, owner, location) and its submit button. A toolbar directly above the results holds what narrows rows already loaded: toggles, segmented filters, the visible-of-total count, and actions that use the results. Mixed together, the user cannot tell which controls need the submit button, and result actions read as part of the search.
- Persistent filters belong in a sidebar or filter bar above the collection
- **One axis, one control.** Mutually exclusive states (not started, in progress, done) get one segmented control or select covering the whole axis, with counts. No second control, such as a "hide done" toggle, cuts the same axis: the two can contradict each other, the counts stop adding up and an empty result cannot be explained.
- Active filters should be visible as chips/tags that can be individually removed
- "Clear all filters" removes all active filters in one action
- Filter count badge on the filter button when filters are active: `Filter (3)`
- **A folded chip row unfolds with an action, and nothing moves.** Style the "4 more…" control as a link in the chips' geometry, not as another chip, or it reads as an option named "4 more". It is a `<button>`, not an anchor. If it toggles to "Show less", it carries `aria-expanded` and keeps focus; if it disappears on unfold, focus moves to the first revealed chip. Unfolding appends the hidden chips after the shown ones, keeps the order the user was looking at, and keeps the row label on the first row.

### Empty states
- **No results from filter:** "No results for these filters. [Clear filters]" — do not show a generic empty state
- **Genuinely empty collection:** show a call to action for the first item: "No projects yet. [Create project]"

---

## Search and Autocomplete

Search is how users find one thing in a large set, so it must feel **instant and recognisable**.

**Suggest from the first keystrokes.** Start returning results after **1 character, at most 2–3** — don't make the user finish typing or press enter to see anything. Results appear live in a dropdown as they type.

**Make a valid result recognisable at a glance.** The whole point of a suggestion list is that the user spots *their* result in a long list without reading every row. Give each result more than a bare string:
- a **thumbnail/image** where the item is visual (products, people, files),
- the **category / area** it belongs to, and for typed domains (products, spare parts, services) a **category icon and colour** so the type is legible before the label is read — find good brand-appropriate icons for these result types (see [[brand-visual-language]]),
- the matched text **highlighted** within the result.

This is a *soft* rule — not every search needs images — but the goal is constant: **the user should identify the right result out of many, fast** (reading is time — see [[ui-density]]).

**Give a way out to the full results.** The dropdown is a shortcut, not the whole story. Always offer "See all results for '…'", opening a **full listing/results page with filters** (the collection patterns above) for when the quick suggestions aren't enough.

**Fully keyboard-navigable.** Arrow keys move through suggestions, Enter selects, Esc closes — and it must all work by mouse too. Search is a power-user path; don't force the hand off the keyboard.

---

## Table-Specific Patterns

### Sticky header
Table column headers stick to the top when scrolling vertically — users must always be able to see what each column means.

The header stays on the table's own surface, in secondary text over one strong bottom rule; uppercase is a good default for short labels, not a requirement. A tinted band is reserved for group rows inside the table, or the reader cannot tell a column label from a grouping, and several small tables in one view stack into stripes. The header gains a shadow only while rows scroll under it; a permanent shadow reads as a toolbar. Filters sit in a toolbar above the table, never inside the header.

### Sticky first column
For wide tables that scroll horizontally, the first column (row identifier — name, ID) sticks to the left, on an opaque background.

**A comparison table opens at the viewer's own column.** When one column is the viewer's own (their plan or region) and the table is wider than the screen, open it scrolled so that column sits right after the pinned labels. Leave the next column partly visible where there is one; cut-off content signals that the table scrolls. Set the position once on open, instantly rather than animated and mirrored in right-to-left layouts, never after the viewer has scrolled, and check that the pinned labels cover no part of the column.

**Marking the viewer's column must not move it.** A ribbon, ring or label on the viewer's own column takes space; reserve the same space in every column, or draw the mark outside the flow, so the headings and values stay on the same baselines as their neighbours. A column a few pixels lower reads as a layout bug exactly where the mark draws the eye.

### Row actions
In a list people browse, per-row actions (Edit, Delete, View) appear on hover and on keyboard focus in the rightmost column. At rest they add visual noise. Touch has no hover, so there the row menu (⋯) is always visible.

```
[Name]  [Status]  [Date]  [Amount]          ← at rest
[Name]  [Status]  [Date]  [Amount]  [Edit] [⋯]  ← on hover or focus
```

**In a work queue the action is always visible.** When the action is the reason the list exists, such as Approve and Reject in an approval queue, it shows at rest, the same on every row. The rest (Comment, Reassign) go in the row menu.

- **Keep the column of buttons quiet.** Outline the main action and make the other a ghost button or a link. Use the small size and muted colour, never a filled button on every row. Text still meets contrast, and targets stay at least 24px.
- **Many at once goes through the bar.** When one or more rows are selected, the selection bar above the list shows the count and the same actions. "Select all open" there picks every row still waiting.
- **On a phone** the actions collapse into one dropdown button per row, at least 44px high.

**A withheld action leaves one constant phrase in its slot.** When an action that shows in the row at rest is unavailable and several independent checks can cause it, the slot states the consequence in the same words on every blocked row, and the failed checks are listed on demand as label and value pairs. Per-cause text in the row works for one cause and breaks at two: it truncates, grows a "+2" or shows the first and hides the rest, and a column of varying texts cannot be scanned. The list opens on focus and tap as well as hover.

**A one-way action shows its result in its own slot.** When a row action cannot be repeated (send, release, approve), the result replaces the button: the created reference, a timestamp, or a short state. A separate status column repeats what the button's presence already said and splits one fact across two places. Size the slot to the button so rows stay aligned before and after.

### Column resize and reorder
For enterprise data tables: allow columns to be resized by dragging the header border, and reordered by dragging the header. Persist the layout. Offer the same from the column menu: "Move left", "Move right" and a width field ([[wcag-accessibility]]).

### Export
An export uses the labels the screen uses: a field carries the same name in the detail view, the list column and the export header, or the reader doubts it is the same data. Name the action after the format it produces: a button that promises one format and downloads another reads as a fault.

### Empty cells
**Never write "N/A".** It is English jargon that does not translate, it means two things at once (not applicable, not available), and repeated down a column it outweighs the real values. Mark a missing value with an en dash (–) in muted text, aligned like the column's values, with a text alternative such as "No value" for screen readers. A hyphen reads as a minus sign next to numbers.

Leave a cell blank only in a sparse column where most rows have nothing; elsewhere a blank reads as still loading or broken. Zero is a value: write `0`. Where the reason matters, say it in words: "Not measured", "Pending". A value that exists but is unknown may show "?"; even that says more than "N/A".

---

## Making Numbers Comprehensible

A raw number is hard to judge on its own — "1,240 users" or "€48,900" means little without a reference. Presenting data is not just laying out the figures; it is giving them the context and shape that let a user *understand* them at a glance.

**Give a number a reference.** A bare value communicates far less than a value with a baseline: a percentage, an average, a delta, or a comparison. "€48,900 (+12% vs last month)", "72% of target", "avg 3.4 per user" — the comparison is usually the insight, not the absolute figure.

**Visualise when the story is a pattern.** Reach for a graph when the message is a **trend, distribution, comparison, or relationship** the eye reads faster than a column of digits. A single KPI can pair with a sparkline; a set of categories reads better as a bar chart than a table. A table is for looking up exact values; a chart is for seeing the shape.

**Show time-series for anything that evolves.** If a value lives and changes over time — revenue, usage, a status history — present its trajectory, not just the current snapshot. A trend line answers "is this getting better or worse?" that a single number never can. Whenever something is time-dependent, consider showing its history alongside its current value.

**Choose familiar, widely-understood chart types.** Pick the chart most people already know how to read — **bar, line, area, pie/donut, sparkline** — over an exotic one (sankey, radar, chord, treemap) that looks impressive but forces the user to *learn the chart* before they can read the data. Novelty in a chart type is a tax on comprehension; spend it only when a common chart genuinely can't tell the story.

**Limited, semantic palette.** At most 2–3 colours; each means exactly one thing (see [[status-colors-and-errors]]). Traffic-light or a known convention (brand-primary vs grey). Need more distinctions? Add a legend or tooltips — don't add hues. Chart craft (axes, legends, light/dark): `dataviz`. Pairing a chart with its table: [[coordinated-data-views]].

**One indicator carries everything about its subject; one legend per page at most.** Whatever describes a single thing (a row, a card, a record) goes into the same indicator: values and identifiers sit on the marks themselves, not in a bar plus a list or key beside it. When space runs out, degrade in steps: full label, then the number only, then nothing visible, with the full text in a tooltip or `title` and in the accessible name. A page has at most one legend, for what the marks cannot say themselves (usually what the colours mean); no mini-legends inside rows, cards or components. A key beside each indicator makes the eye travel and hold the mapping in memory, and a side list repeats the indicator in words.

**Every colour key is one Legend component.** Its swatch shape follows the mark it explains: a square for areas and bars, a dot for points and status dots, an outline for a state drawn as an empty cell. One swatch size and one label colour hold across the product. A text-only note under a chart is not a legend and gets no swatch.

**Two graphics side by side split the work.** One encodes position (where a value sits on a scale), the other distance (how far it is from a reference). Two charts that both encode position say the same thing twice.

## A Dashboard Summarises, It Does Not List

Give each dashboard card two or three figures and at most two example rows as evidence, with a "View all (n)" that opens the full list in place. Stacking complete lists down a page produces a report that happens to have cards on it.

A front page rendering every row it owns forces the reader to scan all of it to find the line that concerns them, which is the exact work the dashboard existed to remove. Stacked lists also have no hierarchy between them: nothing claims to matter more than anything else, so the page reads as a dump and people learn to scroll past it. Figures give the page a scannable top layer, and the sample rows prove a figure is real without becoming the content.

**Two rows, not five.** One row reads as an accident of ordering. Five has started the list the card was supposed to avoid. The drill-down itself belongs in [[coordinated-data-views]].

**A work queue is not a sample.** When the user must clear the rows, such as blocking exceptions or pending approvals, show all of them with their actions up to about ten. Above that, show the most urgent and link to the full queue with its count.

### The Line Is the Row When the Line Is What Users Act On

If people select, edit and count lines, keep the line as the table row and render grouping as light group-header rows with a group-by switch. Do not nest lines under a parent that must be opened first: an accordion makes the parent the unit, costs a click per group, hides lines from sorting, and breaks as soon as one line leaves its parent. Header rows keep one sortable list, still allow select-all per group, and let the same data be regrouped by another key.

### Marks Say Only What the Data Says

**An internal score is never shown as a percentage.** A number computed for ranking or weighting is not a measurement the reader can check: there is no object on the screen that is 21% of anything. Show the verdict as a word and, under it, the actual values that were compared. Those are what can be acted on.

**A repeated mark is drawn only when every element carries data.** A timeline, sparkline or grid earns its width only if each bar or cell encodes something. Eight empty bars and one lit bar still look like a chart, so the reader reads a history that was never measured. Wait for the data or show the one value as text.

**Plus and minus mean a before and an after.** Use added and removed marks only when the same thing is compared at two times. When peers sit side by side, a value one side lacks is reported as absent in plain words and gets no diff mark: "− shop: no gradients" says the shop removed them, which nobody did.

**Words inside a mark stay label size.** Text in a treemap, chart or badge grid is read like any other label: 12px at the smallest, an exception to the 14px floor in [`modular-scale-typography`](../modular-scale-typography/SKILL.md). When the mark has to shrink, merge or drop cells, widen the mark, or remove the words; never scale the words down with it. A mark whose labels fall to 7–8px reads as decoration with noise in it.

### The Title Is the Link, the Card Is Inert

In a list of records, the record's name opens it. A link stretched over the whole card leaves no room for a second destination without nested anchors, puts hover styling on the entire surface, and turns every text selection into a navigation. A second destination, such as the live site, gets its own icon beside the name.

A table or list row whose job is to open a detail view is the exception: the whole row is one target, because a small icon or name as the only way in is a target people miss. Stretch the row's one real link over the full width (an `::after` covering the row) rather than a click handler, which loses keyboard access, middle-click and the link role. The objections to a whole-card link are met by layering, not by giving up the row: a second destination and any control sit above the overlay with their own stacking, and a value people copy gets its copy button there too. Where rows are selectable, the row click selects (see above) and the name stays the link; one row never does both. Cells stay on one line with an ellipsis, and the table scrolls sideways before any cell wraps, so every row keeps one height and the column stays scannable. The ellipsis clips only the picture: the full text stays in the DOM for screen readers and on the detail page the row opens, which is also how touch users read it. A `title` is a pointer convenience on top, never the only way to the text. An arrow or chevron that marks rows as links sits at a fixed edge of the row or is dropped; trailing the label, it lands somewhere else on every row and reads as scatter.

Decide per card. A card may be one link as a whole only when it has a single destination, nothing else to interact with, and no text the reader would copy. Otherwise it stays a plain container with a labelled link inside. A link never contains another link.

### Copy Buttons Are for Identifiers

Give one-click copy to identifiers a user carries into an email or another system: order, invoice and reference numbers. Leave names, amounts and dates alone; copy on every field is clutter that hides the ones that matter. Confirm at the button with a short message that clears itself, and hide the button when the value is empty. Keep the button on the value's line.

---

## Review Checklist

- [ ] Is a view mode toggle offered when data has both visual and detail dimensions?
- [ ] Is the user's preferred view persisted across sessions?
- [ ] Is the entire row or card the selection hit area — not just the checkbox?
- [ ] Does selected state use a subtle background colour shift (`--color-primary-subtle`)?
- [ ] Does a mass action toolbar appear when items are selected, showing the selection count?
- [ ] Do destructive mass actions require a confirm dialog naming the item count?
- [ ] Does "Select all" work per page, with an option to extend to the full dataset?
- [ ] Are active filters visible as removable chips?
- [ ] Is a "N more…" control styled as an action, and does unfolding append without re-sorting?
- [ ] Once a selection exists, does the summary line count the selection rather than the search result?
- [ ] Does the empty state differ between "no results" and "genuinely empty"?
- [ ] Are per-row actions revealed on hover and focus in browse lists, always visible in work queues, and reachable on touch?
- [ ] Are repeated row buttons small and quiet, with at most one outlined and none filled?
- [ ] Does a dashboard show a short work queue in full, with its actions?
- [ ] Does each filterable axis have one control, with no second toggle on the same axis?
- [ ] Does a table header share the table's surface, with tint kept for group rows and a shadow only while rows scroll under it?
- [ ] Is every colour key the one Legend component, with its swatch shape matching the mark?
- [ ] Does a bulk action that will skip blocked members carry a warning-colour dot, not an asterisk, with the count in its accessible name?
- [ ] Does each indicator carry its own values and identifiers, with at most one legend per page and none inside rows or components?
- [ ] Does a wide comparison table open with the viewer's own column beside the pinned labels and the next one partly visible?
- [ ] Does the mark on the viewer's own column leave its headings and values on the same baselines as the other columns?
- [ ] Is the table header sticky when the table scrolls vertically?
- [ ] Does an export use the same field names as the screen, with the export action named after its real format?
- [ ] Do missing values show a muted en dash with a text alternative, never "N/A", and is zero written as `0`?
- [ ] Are key numbers given a reference (%, average, delta, comparison) rather than shown bare?
- [ ] Is a graph used where the story is a trend/distribution/comparison, and is time-evolving data shown as a time-series, not just a snapshot?
- [ ] Are chart types familiar and widely understood (bar/line/area/pie/sparkline) rather than exotic ones that must be learned before they can be read?
- [ ] Are controls that need a new fetch in the form, and filters on loaded rows in a toolbar above the results?
- [ ] Does a row whose at-rest action is withheld show one constant phrase in the action's slot, with the causes listed on demand and reachable by keyboard and touch?
- [ ] Does a one-way row action show its result in the slot the button occupied, instead of a separate status column?
- [ ] Does a chart/infographic use a small, semantic palette (≤2–3 colours, traffic-light or a known convention), with each colour meaning one thing — and a legend/tooltips where the encoding isn't self-evident?
- [ ] Where the line is the unit, is grouping shown as header rows in one flat table rather than accordions?
- [ ] Is every percentage on screen a measured share of something, never a surfaced internal score?
- [ ] Does every bar or cell in a repeated mark carry a value, with the mark removed otherwise?
- [ ] Are + and − used only for change over time, with cross-peer absence stated without a diff mark?
- [ ] Do cards link from the title only, with a second destination as its own icon?
- [ ] Does a non-selectable row that opens a detail view open from its whole width through one stretched link, with inner controls above it, cells kept to one line and any link icon at a fixed edge?
- [ ] Is a whole-card link used only for a card with one destination and nothing inside to click or copy?
- [ ] Do copy buttons sit on identifiers only, confirm at the button, stay on the value's line, and hide when the value is empty?
- [ ] Do empty values sort last in both directions, and is a browser sort on paged data stated or moved to the server?
- [ ] Do words inside a chart or mark stay at label size, with cells merged rather than text shrunk?
