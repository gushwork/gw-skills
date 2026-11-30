---
name: relay-design
description: >
  The Relay design system for the LLM gateway monitoring app: tokens, type,
  chart colours, components, layout and copy rules for cost, request,
  latency and error screens. Use when building, styling, or reviewing any
  Relay UI; when adding a dashboard, chart, stat card, budget view, request
  log, alert, drawer, or documentation page; when picking colours, fonts,
  spacing, or number formats; or when the user mentions Relay, the design system, DESIGN.md,
  tokens, dark/light theme, or "make it match the design".
---

# Relay Design

Relay is the console for an LLM gateway: every request routed to every
provider, what it cost, how long it took, and whether it worked. It should
read like a live instrument panel: quiet chrome, alive data. Numbers are the
content. Colour is keyed to meaning: **every metric owns a hue** that follows
it from tile to chart, and the brand cobalt marks action and place.

Full spec: [DESIGN.md](DESIGN.md). Live design system (brand book, previews):
https://claude.ai/code/artifact/b4f583fb-16cb-4315-9bce-cd691bc48eb2
(kept in step with this skill).

## Persistence

ACTIVE whenever you touch Relay UI: new screens, components, charts, copy, or
reviews. Still active if unsure. Off only if the user says so for the task.

## Files

| File | Use |
|---|---|
| `assets/tokens.css` | CSS custom properties for both themes + type-style classes. Import once at the app root. Generated: never hand-edit. |
| `assets/components.css` | Styles for every component (`rl-` classes). Import after tokens.css. |
| `assets/components.tsx` | React reference components + formatters. Copy into the app; don't re-invent them. |
| `assets/docs.css` | Layout and prose for documentation sites: top bar, sidebar, article, "On this page" rail, code, callouts, tabs, steps, cards, search, screenshots, diagrams. A snapshot of `docs-site/assets/css/docs.css` in the repository, which is the source. |
| `assets/tokens.json` | Source of truth for token values. Edit here first, then run `build_tokens.py`. |
| `examples/dashboard.html` | Full reference page: alerts → filters → metric tiles + hero chart → secondary charts → outcomes → request log. Has a theme switch. |
| `examples/shell.html` | App shell: Sidebar with jump-to, TopBar with Live, and the open account menu. |
| `examples/docs.html` | A documentation page: top bar with search, sectioned sidebar, article with callout, table, code, tabs, steps, screenshot and cards. Has a theme switch. |
| `scripts/build_tokens.py` | Regenerates `tokens.css` from `tokens.json`. |
| `scripts/check_contrast.py` | WCAG check of every text/ground pair in both themes. Run after any colour change. |
| `DESIGN.md` | Every token with its usage, component specs, content rules, don'ts. |

Fonts load from Google Fonts:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap`

## Workflow

1. **Reuse first.** Check `components.tsx` for the thing you need (Button,
   Badge, HttpStatus, SegmentedControl, Chip, StatCard, MetricTabs, Hero,
   Sparkline, BudgetMeter, BarChart, AreaChart, PieChart, RequestTable, Table, Sidebar,
   TopBar, LivePill, CommandPalette, Avatar, TextField, Select, EmptyState,
   Drawer, Payload, TextArea, Switch, RadioGroup, CheckList, ListField,
   CopyField, Dialog, ConfirmDialog, PageTabs, Alert, Callout, CodeBlock, Tabs,
   Steps, LinkCard, InsightCard,
   RequestDrawer, CostValue, Icon). Extend with a prop before writing a new
   component.
2. **Tokens only.** Every colour, space, radius, font and shadow is a
   `var(--token)`. No raw hex, no px values off the 4px scale, no new font.
   A metric's hue reaches a component through `--hue: var(--series-N)`.
3. **Format numbers** with `formatCost`, `formatTokens`, `formatLatency`,
   `formatDelta`. Never hand-format money or durations.
4. **Lay out** by the page order below.
5. **Check** against the checklist at the end; run
   `python3 scripts/check_contrast.py` if you touched a colour.

## Core rules

**Themes.** Dark is the default; light is fully supported. Both are neutral,
with no blue tint: light is a soft gray canvas (`bg` #f7f7f8) with white
panels, dark is near-black (`bg` #0b0b0c) with panels one step up. Theme is
`data-theme="dark|light"` on `<html>` (no attribute = follow the OS). Test both.

**Surfaces.** Page `bg` → cards, panels, sidebar, top bar, tables (header row
included) and inputs on `surface` + 1px `border` + `shadow-card` → floating
layers (popovers, menus, tooltips, dialogs, drawers) and the selected segment
on `surface-raised` with `shadow-popover` / `shadow-thumb` → hovered rows, nav
and menu items on `surface-hover` → wells and tracks (segmented track, code,
payloads, neutral badges, search field, meter tracks) on `surface-sunken`.
Cards never get a drop shadow; card padding is `space-5`.

**Borders are quiet.** `border` is the hairline. `border-strong` is the
deliberately soft resting edge of inputs, selects, secondary buttons and filter
pills; it darkens to `border-hover` on hover, and the solid 2px `focus` ring
marks focus. Tone never tints a border: alerts, callouts, badges, chips, steps
and the current nav item have no coloured outline. Only a selected metric
tile's edge takes its hue.

**Text.** `ink` for values and key columns; `ink-muted` for labels and
secondary cells; `ink-subtle` for timestamps and axis ticks only — never for
anything a person must act on.

**Accent.** Gushwork cobalt, the brand hue. Solid `accent` fill on the primary
button (text `on-accent`, one per view) and an on Switch. The current nav item,
selected rows, chosen chips and a calendar range use `accent-soft` with
`accent-ink` text and no outline. The segmented control's selected option is a
neutral raised thumb, not accent. Links `accent-ink`; `focus` ring solid. Never
a chart series, never a status. `danger-solid` fills only the confirm button of
a destructive ConfirmDialog (Button variant `destructive`).

**Metric hues.** Colour is bound to the metric and travels with it:

| Token | Hue | Metric |
|---|---|---|
| `series-1` | violet | Requests |
| `series-2` | orange | Cost / spend |
| `series-3` | teal-green | Tokens |
| `series-4` | gold | Latency (p95, mean) |
| `series-5` | rose | Error rate, fifth category |
| `series-6` | lime | Answer quality (judge scores); never a category slot |
| `series-other` | neutral gray | Other in a breakdown, never a metric |

A metric's hue shows in its chip, its tile's sparkline and selected wash, its
chart marks and its tooltip swatch, and nowhere else. Text never wears it.

**Status.** State only, always with an icon or word:

| Token | Means |
|---|---|
| `success` | 2xx, on track, within SLO |
| `warning` | 4xx, 429 rate limit, slow (≥ 2 s), budget ≥ 80% |
| `danger` | 5xx, timeout, over budget, destructive action |
| `info` | cache hit, fallback engaged, neutral notice |

Keep status colour small: HttpStatus is a 6px dot with a soft halo + code +
reason; Alerts sit on `surface` with the plain hairline and an icon chip;
Badges use the `-soft` ground and the matching text colour, no outline. Deltas are small pills: success/danger soft ground, arrow, mono.

**Gradients.** One hue fading to itself only: bar fills (100% → 50%), area
fills (38% → 0), the sparkline area, a selected tile's wash. Never two hues,
never decoration.

**Charts.**
- Counts per bucket are bars; latency and rates are a line over an area.
- One y-axis per chart. Cost vs requests = two charts, never dual-axis.
- Gridlines `chart-grid`, dashed; baseline `chart-axis`; ticks `ink-subtle`
  in mono 11px. Round axis maxima with round steps.
- Bars: 6px rounded top, flat base, 2px gap. Lines: 2px.
- Hover tooltip on every chart with the series swatch. Single-series charts
  have no legend (the title names the metric); 2+ series need a legend.
- Light theme: `series-3/4/5` are under 3:1 on `surface` — the gradient fill
  and stated peak carry them; add direct labels or a table view when a chart
  stands alone.
- A single number is a tile, not a chart. The hero states Peak, and Average
  for counts only.
- **Shares of a whole are a PieChart** (DESIGN.md, *Shares of a whole*): one
  metric split by one category over the range ("Requests by model"). A ring,
  never a solid pie: 176px, hole 64%, the total in `metric` with its unit in
  `label` in the hole. Slices clockwise from 12 o'clock, largest first, Other
  last. A breakdown is the one place slots go by rank: busiest `series-1`, then
  `series-2`… Past five, the busiest four keep theirs and the rest fold into
  **Other** in neutral `series-other`. Flat fills, parted by a 2px `surface`
  gap. A legend beside the ring (swatch, name, value, share to one decimal) is
  required and is the chart's text; nothing is written on the ring. Hover dims
  the other slices to 50% and tips value, name and "38.4% of requests". Over
  time, two ranges, one category or close shares: not a pie. To offer several
  breakdowns, put SegmentedControls at the right of the card head (measure
  first: Requests / Spend; then category: Model / Vendor); title and Chip
  follow the choice, slices re-rank, and an empty breakdown is a sentence.

**Type.** Inter for interface text and headline numbers; JetBrains Mono for every
ID, model name, provider name, payload and table number. Classes: `display`,
`title`, `heading`, `body`, `body-sm`, `label`, `metric-xl`, `metric`, `mono`,
`mono-sm`. Weights: 600 for display, titles, headings and big numbers; 500 for
labels; 400 for the rest. Big numbers are sans with tabular figures and a
lighter unit. `label` is sentence case and `ink-muted`, never uppercase.
Numeric columns: right-aligned, tabular figures, sans headers.

**Space and shape.** 4px grid: `space-1` 4 · `space-2` 8 · `space-3` 12 ·
`space-4` 16 (card gap, cell padding-x) · `space-5` 24 (card padding, row gap) ·
`space-6` 32 (page gutter) · `space-8` 48. Radii: `radius-sm` 6 badges/chips/bar
ends, `radius-md` 8 controls/nav items, `radius-lg` 12 cards/tiles/alerts,
`radius-xl` 16 hero panel/dialogs/drawer/palette, `radius-pill` meters/dots/Live.

**Focus and motion.** 2px solid `focus` outline, 2px offset, on everything
interactive. Motion answers a touch: 120–180 ms opacity/transform (a tile
lifts 1px, a hero chart rises 6px when its metric changes, a drawer slides).
The only ambient motion is the Live dot's breath and a skeleton's shimmer. Live
numbers update in place; no count-up. Honour `prefers-reduced-motion`.

## Forms, overlays and filters

- **Fields:** TextField, TextArea, Select share one shell (label above, 32px
  control, hint or error below; `reserve` so messages move nothing; `mono` for
  anything pasted or copied). Errors say what to enter, with an example.
- **Choices:** a view option among few → SegmentedControl; one of a short list
  in a form → RadioGroup; on/off applied at once → Switch; several from a long
  list → CheckList; several from a searchable set → MultiSelect; a short list
  of free values → ListField; a value to copy → CopyField.
- **Overlays:** Popover (small editors, menus), Dialog / ConfirmDialog (a
  question or short form; destructive confirm is solid red and repeats the
  verb), Drawer (detail and longer forms, footer actions on the right),
  CommandPalette. One overlay at a time.
- **Filters and time:** FilterBar on the left of the row above a list, the time
  range on the right: SegmentedControl on live pages, TimeRangePicker where any
  days can be picked. Everything on the page follows it.
- MultiSelect, Popover, FilterBar, TimeRangePicker/RangeCalendar and
  PageSkeleton depend on the app's routing and zone helpers, so they are not in
  `components.tsx`: use them from the app (`ui/components/`), styled by
  `components.css`. The design system has a live preview of each.
- JSON a person edits is a **JsonEditor** (`ui/components/relay.tsx`, CodeMirror in
  `ui/components/json-codemirror.ts`), not a TextArea: it needs the CodeMirror
  packages, so it is not in `components.tsx` either. DESIGN.md has its spec.

## Page layout

**Shell.** Sidebar (224px, jump-to field under the brand, every group open,
sentence-case group headings) on the left; to its right a 56px TopBar over the
page. The TopBar holds the Live pill (watched pages only), the gateway host
and environment on the left and the account menu on the right. The Sidebar's
brand row and the TopBar share one 56px height and one hairline. Account and
gateway never sit in the Sidebar.

1. **Alerts** — most severe first, three at most.
2. **Filter row** — `display` title left; time range (SegmentedControl or
   picker) right. Everything on the page follows it.
3. **Metric tiles** — four, as tabs: Spend, Requests, p95 latency, Error rate.
4. **Hero chart** — the open tile's metric, full width, with any limit
   (budget, rate limit, SLO) drawn on it through `reference`.
   Under it, the **InsightCard**: the AI summary of what it shows, with follow-ups.
5. **Secondary charts** — a 3-up row of small cards keyed to their chips.
   BudgetMeters sit in cards alongside.
6. **Outcomes** — one split bar, then counts.
7. **Request log** — RequestTable, sticky header, newest first. Row click →
   RequestDrawer: cost breakdown (input, cached, output, total), timing,
   request/response payloads in `surface-sunken`.

Gutters `space-6`, rows `space-5`, gap between cards `space-4`, card padding
`space-5`. Cmd/Ctrl+K opens the command palette everywhere. Pages that are
watched, not edited, can refresh every 30 s behind the Live pill, which is off
by default and reads "Turn on live" until selected; pages with forms
never do.

## AI in the interface

Relay explains its own numbers without turning into a chat app.

- **One InsightCard per page**, directly under the hero chart: two or three
  sentences on what changed, why, and what acting on it would save or cost.
  Quote only figures that are on the page.
- **Always labelled.** The sparkle Chip and the line "Generated by Relay at
  14:02. Check the figures before acting." The sparkle means "written by AI"
  and is used for nothing else.
- **Ask, don't hunt.** Up to three suggested follow-ups as quiet pills and an
  ask box on `surface-sunken` with a primary send button. Answers stay in the
  card or a Drawer, never a modal chat.
- **No AI styling.** No gradients, glows, shimmer or purple on AI surfaces.

## Documentation surfaces

Docs, guides and API references use the same tokens, type and voice. Follow DESIGN.md's *Documentation* section and start from `examples/docs.html` and `assets/docs.css`:

- A 56px top bar (centred search with `⌘K`, the page version switch (person and robot icons for **Human** / **LLM**), theme) over a 44px row of tabs, each with an icon in its own hue; a 264px sidebar for the current tab whose groups are accordions with hue Chips and whose pages carry icons; a 740px article under a hue Chip title, and an "On this page" rail.
- Notes are **Callouts**, code is a **CodeBlock** on `surface-sunken` (never black), the same request in several languages is **Tabs**, tasks are **Steps**, home and "where next" are **LinkCards**.
- Screenshots are captioned cards in both themes with no real data; diagrams are drawn in the page's tokens. Update both with the text they support.
- Headings and labels in sentence case, UI labels in bold, code in backticks.

## Copy and numbers

- On-call-note voice: subject, fact, number. "Support bot has used 92% of its
  monthly budget", not "Heads up! You're almost out of budget".
- Sentence case everywhere, labels and column headers included. No emoji, no
  exclamation marks. Dashboards state facts without "you"; settings and empty
  states may address the user. Say what is plotted in a sentence, not a dotted
  string of fragments.
- Money `$1,284.07`; under $1 four decimals `$0.0654`; zero `$0.00`. Render
  per-request costs with `CostValue`, which dims the last two decimals.
- Tokens `980 · 1.8k · 12k · 1.2M`. Latency `842 ms` → `2.31 s` at 1,000 ms.
- Deltas `+12.4%` / `−6.1%` with arrow, coloured by good/bad (spend, latency,
  errors are good when down), then "vs prev. period".
- Time: relative inside the last hour ("12s ago"), then 24-hour `14:02:11`.
- Model/provider names exactly as the provider spells them, in mono.

## Iconography

No brand icon set. Use the `Icon` component for what it has; for anything else
use Lucide at 16px, 1.5 stroke, round caps, `currentColor`. The mark is the
supplied Gushwork logo, unmodified, beside "Relay" in Inter 600.

## Refuse by default

- Raw hex / off-scale px in components
- Gradients that cross hues, glows, blue-to-purple washes, coloured
  left-border cards, gradients as decoration
- Solid status fills (badges, banners): status is a soft ground, a hairline and
  an icon
- Dual-axis charts, rainbow palettes, series recoloured when filters change, a
  metric wearing another metric's hue
- Solid, 3D or exploded pies; a pie over time, past five slices or of one
  category; labels or percentages on the ring; Other in a category's hue
- Status shown by colour alone
- `accent` used as a series or status
- Uppercase labels, tracked-out eyebrows, new fonts, emoji as decoration
- Drop shadows on cards; count-up animation on live numbers
- Dark or tinted borders: no `ink-subtle` or tone-mixed outlines on controls,
  alerts, badges or nav items; no blue-tinted backgrounds
- An accent fill on a selected segment; a solid red button outside a
  ConfirmDialog
- AI text without the sparkle and provenance line; AI surfaces styled with
  gradients or glows; a limit written in a footnote instead of drawn on the chart

## Checklist before done

- [ ] Only tokens; renders correctly in dark **and** light
- [ ] Existing components reused; numbers via the formatters
- [ ] Status has icon/word; each metric wears its own hue, from tile to chart
- [ ] One y-axis per chart; tooltip present; legend rules followed; limits drawn with `reference`
- [ ] A pie is a ring with its total in the hole, rank slots, Other last in `series-other`, and a legend of values and shares
- [ ] AI-written text is in an InsightCard with its provenance line
- [ ] Keyboard focus visible on every control; tiles reachable by arrow keys
- [ ] Forms, overlays and filters use the console components (Forms, overlays and filters above)
- [ ] Copy follows voice and number rules; no uppercase labels
- [ ] `prefers-reduced-motion` respected
- [ ] Documentation pages use the Callout, CodeBlock, Tabs, Steps and LinkCard pieces, with screenshots and diagrams kept current
- [ ] `check_contrast.py` passes if any colour changed

## Changing the system

Token changes go in `assets/tokens.json` first, then `python3
scripts/build_tokens.py` regenerates `tokens.css`, then mirror the change in
`DESIGN.md` and run `check_contrast.py`. New components go in `components.tsx`
+ `components.css` with an entry in DESIGN.md's component table. Keep the
live design system (link above) in sync.

## Output

Code first. If you deviated from a rule, one line:

`design: [rule] skipped because [reason].`
