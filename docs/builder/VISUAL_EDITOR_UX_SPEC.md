# Visual Editor UX Specification

Status: specification. The editor extends the existing Website Control Center (`/admin`), keeping its sign-in, sidebar and page list. Wireframes in the element catalogue are illustrations.

## 1. Layout

```
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ ◂ Pages  Home ▾   EN|ES   [🖥 1440][💻 1024][▭ 768][📱 390][⌗ 360]   ↶ ↷  Saved ✓  Preview  Publish ▾ │  top bar
├────────────┬─────────────────────────────────────────────────────────┬────────────────┤
│ + Add       │                                                         │ Button ▸ Book   │
│ ▤ Navigator │                 CANVAS (iframe of the real page,         │ Content Style   │
│ ◇ Components│                 draft mode, device width)                │ Layout Adv      │
│ ▦ Templates │                                                         │  …controls…     │
│ 🎨 Design   │   selected node: outline + name tag + toolbar            │                 │
│ ✨ AI Studio │   [↑][↓][⧉][👁][🔒][⋯]                                   │                 │
├────────────┴─────────────────────────────────────────────────────────┴────────────────┤
│ Breadcrumb: Page › Book mixing (section) › Columns › Column 2 › Book mixing (button)      │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

- **Left rail** (one panel open at a time): Add (element library), Navigator (tree), Components, Templates, Design (tokens), AI Studio (Phase 4).
- **Canvas**: the existing frame editor iframe, rendering the page draft exactly as visitors will see it (same server renderer), at the chosen device width; zoom 50–200%.
- **Right panel**: property panel for the selection, tabs per category groups (Content · Style · Layout · Advanced, with sub-sections Typography, Background, Border, Spacing, Effects, Position, Responsive, Animation, Interactions, Link, Visibility, Accessibility, Data).
- Legacy (theme) sections are selectable and keep today’s inspector (text, links, images, hide, move); a **Convert to builder section** action is offered where the conversion is lossless, with preview.

## 2. Element library (Add)

- Search box (names, aliases, use cases — “counter” finds *Animated counter*), category list (18), sub-groups, and filters: *Works in this container*, *Phase available*.
- Each card: wireframe thumbnail, name, one-line purpose; hover shows a larger preview and “Typical pages”.
- Add by drag onto canvas/navigator or click **Insert** (inside the selected container, else after the selected section). Invalid targets show a not-allowed cursor and a reason (“Buttons can’t go inside links”).
- **Recently used** and **Favourites** rows at the top.

## 3. Canvas interactions

| Action | Mouse / touch | Keyboard |
|---|---|---|
| Select | click; click again selects parent level by level (Alt+click) | Tab to canvas, arrows move through siblings, Enter to child, Esc to parent |
| Multi-select | Shift+click | Shift+arrows |
| Edit text inline | double-click | Enter on a text node |
| Move | drag handle; drop line shows position; containers expand drop zones | Ctrl/⌘+↑/↓ |
| Duplicate | toolbar ⧉ | Ctrl/⌘+D |
| Copy / paste / paste style | context menu | Ctrl/⌘+C / V / ⇧V |
| Delete | toolbar ⋯ › Delete | Delete/Backspace (confirm if it has children) |
| Hide / lock | 👁 / 🔒 | Ctrl/⌘+⇧H / L |
| Resize (width, spacing) | drag handles on selection (padding/margin handles visible on hover) | — |
| Undo / redo | top bar | Ctrl/⌘+Z / ⇧Z (200 steps per session) |
| Save to draft | automatic (debounced 1.5 s) | Ctrl/⌘+S forces save |

Hover shows a thin outline and name; selection shows a 1 px accent outline, a name tag and the toolbar. Spacing visualisation shows padding (green) and margin (orange) while dragging.

## 4. Navigator

Tree of sections and nodes with icons, names (renameable), eye/lock toggles, drag reorder with nesting validation, collapse/expand, search, and right-click menu (rename, duplicate, wrap in container, save as component, delete). Hidden-on-this-device nodes are shown greyed with the device icon.

## 5. Property panel behaviour

- Controls are generated from the element schema; each shows its current value and where it comes from (token, component, breakpoint inheritance) and a reset ⟲.
- **Breakpoint indicator**: changing a style while on Tablet writes a tablet override; a dot marks overridden controls; “Reset to desktop” clears it.
- **States**: a Default/Hover/Focus/Active switch for style tabs.
- **Basic → Design → Advanced** disclosure: owners see the essentials first.
- Token-first pickers (colours, spacing, text styles, shadows); custom values allowed under ⋯.
- Inline validation messages next to the control (from `validate`), e.g. missing alt text, unreachable link, low contrast.
- Bound fields show a chip (“From Services: Mixing”) with a link to the place to edit the source (Link Manager, Services, Business settings).

## 6. Pages, drafts, preview, publish

- Page list (existing) gains **New page** (blank, from template, or AI draft), duplicate, and page settings (URL slug, SEO, language, template).
- States: *Draft saved* · *Unpublished changes* · *Published*. Every save is a draft; the live site changes only on **Publish**.
- **Preview** opens the draft in a new tab with a private, expiring preview link (signed, 24 h, owner/admin only unless shared deliberately); device frame toggle.
- **Publish** shows a checklist: accessibility warnings, missing translations, placeholder text, broken links, performance warnings. Blocking issues (placeholder text, broken required bindings) must be fixed; others can be acknowledged.
- **Publish ▾** options: publish now, schedule (Phase 3), discard draft, view history. History lists versions with author and time; restore creates a new draft.
- Concurrent editing: one editor per page at a time (soft lock with “X is editing since 10:42”; take over with confirmation). Real-time co-editing is out of scope.

## 7. Comments and review (Phase 3)

Pin comments to nodes in draft; resolve; editor role can submit “Ready for review”, admin/owner publishes.

## 8. Empty, loading and error states

- New page: canvas shows “Add a section” with three suggestions (template, blank section, AI draft).
- Saving failure: banner “Not saved — retrying”; edits are kept locally (IndexedDB) until the save succeeds; never silently lost.
- Element render error: the node shows a red outline with the message in the editor; the public page omits only that node.

## 9. Onboarding

First visit: a 6-step tour (library, canvas, panel, devices, preview, publish) skippable; a sandbox page “Builder practice (not public)” the owner can play with — created only with owner approval and never linked publicly.
