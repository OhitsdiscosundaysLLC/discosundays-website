# Element Property Schema

Status: specification. Defines how builder content is stored, validated, versioned and rendered. TypeScript notation; the runtime validator is a hand-written schema checker in `lib/builder/schema.ts` (no new dependency), mirrored as JSON Schema for documentation.

## 1. Builder segment (inside the existing page document)

```ts
// Existing: pages.draft / pages.published = { segs: Seg[], meta… }
type BuilderSeg = {
  id: string;            // 'b_' + 10 random base36 chars, unique per page
  kind: 'builder';
  region: 'main';        // builder content lives in the main region (header/footer stay global)
  label?: string;        // navigator name
  hidden?: boolean;
  tree: Node;            // root node is always type 'section'
  schema: 1;             // document schema version (see §8)
};
```

## 2. Node

```ts
type Node = {
  id: string;                         // unique within the page; stable across edits (used for CSS class .b-<id>, analytics, comments)
  type: ElementId;                    // catalogue id, e.g. 'primary-button', 'image-carousel'
  name?: string;                      // owner label in the navigator
  props: Record<string, PropValue>;   // content + behaviour, validated against the element's PropSchema
  styles?: StyleMap;                  // visual overrides, per breakpoint and state
  children?: Node[];                  // only for containers/nested kinds, subject to nesting rules
  slots?: Record<string, Node[]>;     // named slots (e.g. card: media, body, actions; tabs: one per tab)
  ref?: { component: string; version: number; overrides: Override[] };  // component instance
  visibility?: Visibility;            // device / language / date range / page conditions
  anim?: Animation[];                 // entrance / scroll / hover effects (INTERACTIONS spec)
  a11y?: { label?: string; describedBy?: string; role?: never };       // role is not owner-settable
  locked?: boolean;                   // editor only
  hiddenIn?: Breakpoint[];            // shorthand for responsive hide
};
type Breakpoint = 'd' | 'l' | 't' | 'm' | 's';  // desktop ≥1280, laptop 1024–1279, tablet 750–1023, mobile 390–749, small <390
```

## 3. Property value types

| Type | Stored as | Editor control | Validation |
|---|---|---|---|
| `text` | `{ en: string, es?: string }` | inline edit / input | max length per prop; plain text, no HTML |
| `richtext` | `{ en: RichDoc, es?: RichDoc }` (JSON: paragraphs, headings, lists, marks bold/italic/underline/link/code) | inline rich editor | allowlisted marks only; links validated as URL |
| `number` | number + unit (`px`, `rem`, `%`, `vh`, `vw`, `ms`, `deg`) | slider + input | min/max/step per prop |
| `boolean` | boolean | toggle | — |
| `enum` | string | segmented / select | must be in the option list |
| `color` | token ref `{ token: 'color.accent' }` or `{ value: '#RRGGBB', alpha }` | swatch picker (tokens first) | contrast check where used for text |
| `media` | `{ mediaId: number, alt?: Localised, focal?: {x,y}, crop? }` | media picker | media must exist; alt required unless `decorative: true` |
| `link` | `{ kind: 'page'|'url'|'anchor'|'email'|'tel'|'booking'|'product'|'file', target, newTab? }` | link picker | URL scheme allowlist `https`, `mailto`, `tel`, site paths; `javascript:`/`data:` rejected |
| `booking` | `{ service: ServiceKey }` | service picker | must exist in `booking.config`; destination resolved at render time |
| `product` | `{ handle: string }` | product picker | must exist in `content/products.json` / Shopify |
| `binding` | `{ source: 'business'|'menu'|'services'|'products'|'events'|'artists'|'releases'|'media-folder', key?, filter?, limit? }` | data picker | source must be registered |
| `list<T>` | array of `T` items with ids | repeater (add, drag, duplicate, delete) | min/max items |
| `icon` | `{ set: 'ds', name }` or `{ mediaId }` (SVG) | icon picker | SVG sanitised |
| `code` | string (only `custom-html-embed`) | code editor | sanitiser (SECURITY spec §5) |
| `embed` | `{ url }` | URL input | domain allowlist |

`Localised` = `{ en: string, es?: string }`; Spanish falls back to English and the multilingual report lists missing translations.

## 4. Style map

```ts
type StyleMap = {
  base?: StyleProps;                                 // desktop (d) is the base
  l?: StyleProps; t?: StyleProps; m?: StyleProps; s?: StyleProps;   // cascade downward: d → l → t → m → s
  hover?: StyleProps; focus?: StyleProps; active?: StyleProps;      // state styles (any breakpoint inherits)
};
type StyleProps = Partial<{
  display: 'block'|'flex'|'grid'|'none'; direction: 'row'|'column'; wrap: boolean;
  justify: 'start'|'center'|'end'|'between'|'around'|'evenly'; align: 'start'|'center'|'end'|'stretch'|'baseline';
  gap: Len; columns: number | string; rows: string; colSpan: number; rowSpan: number; order: number;
  width: Len; minWidth: Len; maxWidth: Len; height: Len; minHeight: Len; aspect: '1/1'|'4/3'|'3/2'|'16/9'|'21/9'|'3/4'|'2/3'|'9/16';
  padding: Box<Len>; margin: Box<Len>;                       // values preferably space tokens
  textStyle: TextStyleId; font: TokenRef; size: Len; weight: 300|400|500|600|700|800; lineHeight: number; tracking: Len;
  transform: 'none'|'uppercase'|'lowercase'|'capitalize'; textAlign: 'left'|'center'|'right'|'justify';
  color: Color; background: Background; border: Border; radius: Box<Len>; shadow: TokenRef | ShadowValue;
  opacity: number; blend: string; filter: { blur?, brightness?, contrast?, grayscale?, saturate? }; backdropBlur: Len;
  position: 'static'|'relative'|'sticky'|'absolute'|'fixed'; inset: Box<Len>; z: number;  // absolute/fixed only in allowed parents
  overflow: 'visible'|'hidden'|'auto'; objectFit: 'cover'|'contain'; objectPosition: string; cursor: 'pointer'|'default';
  transition: TokenRef; rotate: number; scale: number; translate: [Len, Len];
}>;
type Len = number | `${number}${'px'|'rem'|'%'|'vh'|'vw'|'svh'|'fr'}` | { token: string } | 'auto';
```

Compilation: each node’s style map → one scoped class `.b-<id>`; breakpoint keys → `@media (max-width: 1279px | 1023px | 749px | 389px)`; states → `:hover`, `:focus-visible`, `:active`. Properties outside the element’s allowed groups (category `groups`) are rejected at save time, so no setting is decorative.

## 5. Element schema (per catalogue record)

```ts
type ElementDef = {
  id: ElementId; category: CategoryId; kind: 'element'|'container'|'nested'|'component'|'section';
  renderer: RendererFamily;                // one of 62
  props: Record<string, PropSchema>;       // derived from the record's content fields + settings
  defaults: { props; styles };             // "Default appearance" (spec C)
  styleGroups: GroupId[];                  // property-panel tabs allowed
  children?: { allowed: ElementId[] | CategoryId[] | '*'; forbidden?: ElementId[]; min?; max? };  // spec F
  slots?: Record<string, { allowed; min?; max? }>;
  needs?: ('islands:carousel'|'islands:audio'|'islands:form'|…)[];   // client JS bundles
  phase: 'P2'|'P3'|'P4'|'P5';
};
type PropSchema = { type; label; required?; repeatable?; bound?; default?; min?; max?; options?; help?; group: 'content'|'settings'|'advanced' };
```

Nesting rules enforced everywhere (canvas drop, navigator drag, paste, AI output, API): a `section` only at the root; no interactive element inside another interactive element (no button in a link, no link in a link, no form in a form); headings levels are suggested from context and the outline checker warns on skipped levels.

## 6. Components

```ts
type Component = {
  id: string; name: string; folder: string; version: number;
  tree: Node;                                          // master
  exposed: { path: string; prop: string; label: string }[];   // which props instances may change
  variants?: { name: string; overrides: Override[] }[];
};
type Override = { path: string /* node id inside master */; prop?: string; style?: Partial<StyleMap>; value: unknown };
```

Instances render the master at `version` plus overrides. Publishing a master bumps the version; instances on published pages update on their next publish, with a page list shown (“12 pages use this component — publish all / review each”). Detach copies the tree into the page and removes `ref`.

## 7. Validation pipeline

`validate(tree)` runs on every save (draft), on paste, on import, on AI output, and again on publish:
1. Structure: ids unique, types known, nesting rules, slot rules, max depth 12, max 1,500 nodes per page.
2. Props: types, required, ranges, enums, list limits; links and embeds against allowlists; media/bindings/booking keys exist.
3. Styles: only allowed groups; values in range; token refs exist.
4. Content safety: rich text marks allowlisted; `code` props through the sanitiser; SVG sanitised.
5. Accessibility lint (warnings; publishing with errors asks for confirmation): alt text, link text, heading order, contrast, form labels.
Errors return `{ path, code, message }` so the editor can point at the exact control.

## 8. Versioning and migration

- `schema` number on every builder segment. When an element’s schema changes, a migration function `migrate[type][from→to]` upgrades stored props on read (and rewrites on next save). Unknown future props are preserved, not dropped.
- Page versions (`page_versions`) store the whole document, so restore reproduces the exact output; the renderer version is recorded with each publish for auditability.
- Element removal from the registry is never silent: stored nodes of a removed type render a neutral placeholder in the editor and nothing on the public page, and the owner is shown where they are.

## 9. Example

```json
{ "id": "b_k3m9q2x7ad", "kind": "builder", "region": "main", "schema": 1, "label": "Book mixing",
  "tree": { "id": "n1", "type": "section", "props": { "scheme": "inverse" }, "styles": { "base": { "padding": { "y": { "token": "space.64" } } } },
    "children": [
      { "id": "n2", "type": "heading", "props": { "text": { "en": "Mix your record with us", "es": "Mezcla tu disco con nosotros" }, "level": 2 } },
      { "id": "n3", "type": "booking-button", "props": { "label": { "en": "Book mixing" }, "booking": { "service": "mixing" } } } ] } }
```
