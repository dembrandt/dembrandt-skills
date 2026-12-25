---
name: node-graph-editors
description: Node-graph, flowchart and canvas editors where the drawing is the data. Use when designing outlets and connections, nested sub-flows, start and end markers or create gestures on a canvas.
metadata:
  priority: 6
  pathPatterns:
    - "components/**"
    - "src/components/**"
    - "**/*.tsx"
    - "**/*.jsx"
  promptSignals:
    phrases:
      - "node editor"
      - "flowchart"
      - "node canvas"
      - "decision tree"
      - "workflow builder"
      - "sub-flow"
      - "react flow"
retrieval:
  aliases:
    - node graph editor
    - flowchart editor
    - workflow builder
    - visual programming
    - diagram editor
  intents:
    - design a node editor
    - nest one flow inside another
    - label connections on a canvas
  examples:
    - how should a loop node show its inner steps
    - do we need start and end nodes
    - users cannot tell which handle means yes
---

# Node-Graph Editors

In a node-graph editor the drawing is the data. Every dot, frame and position either says something the model stores or says something false. Draw only what the model holds, and draw everything it holds that decides behaviour.

## Outlets Carry Meaning

When a node has more than one outlet, which outlet the user drags from is the value being recorded, not a route. Label each outlet in text at the point it is grabbed ("Yes", "No", "Next") and reserve layout space so the node's own content cannot run under the label. Colour may repeat the meaning but never carries it alone. In a control flow, a node with no outlet says so with an "End" text label at the edge where other nodes have one; the label is text on that node, not a node of its own. A missing dot reads as a rendering fault.

## Mark Stored State, Never Infer It From Layout

When positions are computed by a layout algorithm, reading order is not evidence of stored state. A field that decides behaviour (which node runs first, which branch is default) gets an explicit mark even when the layout usually agrees. Layered layouts put nodes with no incoming edge first (leftmost in a left-to-right layout), which is a different property from "where the run starts", and every freshly added node has no incoming edge. The mark looks redundant in every clean example and is the only signal on the day the two disagree.

## A Pointer Is a Badge, Not a Node

If the model stores a concept as a reference to an existing node (the entry point is an id on the graph), show it as a badge on that node with an action to move it ("Make this the start node"). Do not add a placeable start or end object the model cannot store: it would have to be faked on save, and it can be duplicated, orphaned or deleted on its own, states the data cannot represent.

## Nested Flows

A frame drawn around a sub-flow is honest only with exactly one marked entry and one marked exit. An open frame showing inner terminal nodes reads as though their results feed the parent flow. If one entry and one exit cannot be marked, collapse the sub-flow into one node. Entry and exit markers are drawing elements; keep them out of the stored model.

Edit a nested flow in the parent only when all of it fits at a readable size, its frame does not resize during a drag, and connections across the boundary are refused visibly. Otherwise show a read-only preview in the parent and edit the inner flow in its own view.

Every level shows its neighbours. Inside a sub-flow, the path back and a short summary of each parent stay in view; the parent shows a summary of what is inside. On the second of three levels, both the first and the third are summarised.

Preview a collapsed flow as readable rows of text, one per step, not as a scaled-down picture. A miniature keeps the topology and drops the labels, which carry the answer. Let the node grow to fit its rows; where growth is impossible, say how many rows were dropped.

## Connecting

When the user picks an outlet by click or keyboard, move the view quickly so the outlet and its possible targets are all visible, and jump without animation under `prefers-reduced-motion`. Do not move the view by itself during a drag, except to scroll at the canvas edge: targets would shift under the hand. A connection dropped on empty canvas never vanishes silently; say that nothing was connected, or offer "Add step" there.

## Create Complete Elements

If an element is invalid without a companion record (a loop without its inner flow), one create gesture makes both, selects the new element and offers the next step ("Open and add steps"). An empty companion gets its own visible state, not an absent preview. Deleting the element removes the companion too.

A tool where people build something over days keeps a version history. With one, delete at once and say what went: "Loop and 5 steps deleted. [Undo delete]". Without one, confirm before deleting an element whose companion has content, and name the same consequences; other deletes rely on undo ([[notifications-and-recovery]]).

Every drag has an equivalent without dragging, by click and by keyboard: choose an outlet, then choose the target node or "Add step". Where nodes can be placed by hand, a selected node also moves with the arrow keys, or by choosing Move and clicking where it goes. WCAG 2.2 AA requires the single-pointer alternative ([[wcag-accessibility]]).

---

## Review Checklist

- [ ] Is every outlet labelled in text where it is grabbed, with space reserved for the label?
- [ ] In a control flow, does every terminal node say "End" where other nodes have an outlet?
- [ ] Is every behaviour-deciding field marked explicitly, not inferred from layout position?
- [ ] Is every pointer drawn as a badge on its target, with an action to change it?
- [ ] Does every frame around a sub-flow have exactly one marked entry and one marked exit?
- [ ] Is a nested flow edited in its own view, unless all of it fits readably in the parent, its frame holds still during a drag and crossing connections are visibly refused?
- [ ] Does every level show a summary of the levels above and below it?
- [ ] Does a connection dropped on empty canvas get a visible response?
- [ ] Does one create gesture produce a valid element, companion records included?
- [ ] Does every delete have undo, and does one that takes a filled companion name what went with it, or confirm first where there is no version history?
- [ ] Can every connection and node be created and moved without dragging, by click and by keyboard?

See also [[coordinated-data-views]] for a canvas shown beside a table, and [[information-architecture]] for keeping the UI a mirror of the data model.
