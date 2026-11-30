---
name: Relay
description: Design system for an LLM gateway monitoring console: cost, requests, latency and errors, in one live, colour-keyed instrument panel.
themes: [dark, light]  # dark is the default
colors:
  dark:
    bg: "#0b0b0c"
    surface: "#141415"
    surface-raised: "#1c1c1e"
    surface-hover: "#1a1a1c"
    surface-sunken: "#19191b"
    border: "#232326"
    border-strong: "#2f2f33"
    border-hover: "#48484e"
    ink: "#ededef"
    ink-muted: "#a1a1a9"
    ink-subtle: "#8a8a92"
    accent: "#3568ff"
    on-accent: "#ffffff"
    accent-ink: "#8bb0ff"
    accent-soft: "#141c33"
    focus: "#8bb0ff"
    success: "#4cd48c"
    success-soft: "#0e2a1e"
    warning: "#f2c14e"
    warning-soft: "#2a2110"
    danger: "#ff7d85"
    danger-soft: "#2d1317"
    danger-solid: "#d4343b"
    on-danger: "#ffffff"
    info: "#52c7ea"
    info-soft: "#0d2330"
    series-1: "#9a8cff"
    series-2: "#ff8a4c"
    series-3: "#2dd4a4"
    series-4: "#f2b84b"
    series-5: "#ff6f9f"
    series-6: "#b4dc4a"
    series-other: "#6e6e76"
    chart-grid: "#1f1f21"
    chart-axis: "#2e2e31"
  light:
    bg: "#f7f7f8"
    surface: "#ffffff"
    surface-raised: "#ffffff"
    surface-hover: "#f7f7f8"
    surface-sunken: "#f1f1f3"
    border: "#ececee"
    border-strong: "#dcdce0"
    border-hover: "#c2c2c8"
    ink: "#18181b"
    ink-muted: "#56565e"
    ink-subtle: "#6b6b73"
    accent: "#1f5eff"
    on-accent: "#ffffff"
    accent-ink: "#1a4fd6"
    accent-soft: "#eef3ff"
    focus: "#1f5eff"
    success: "#147a46"
    success-soft: "#e6f5ec"
    warning: "#8f5a00"
    warning-soft: "#fbf2dc"
    danger: "#c0262f"
    danger-soft: "#fdebed"
    danger-solid: "#d4343b"
    on-danger: "#ffffff"
    info: "#0a6f96"
    info-soft: "#e3f3f9"
    series-1: "#6f5cf0"
    series-2: "#e8630f"
    series-3: "#0f9f78"
    series-4: "#d49a1a"
    series-5: "#e0457b"
    series-6: "#5a8a12"
    series-other: "#8e8e96"
    chart-grid: "#efeff1"
    chart-axis: "#dcdce0"
typography:
  display:
    fontFamily: Inter
    fontSize: 28px
    lineHeight: 36px
    fontWeight: 600
    letterSpacing: -0.022em
  title:
    fontFamily: Inter
    fontSize: 18px
    lineHeight: 26px
    fontWeight: 600
    letterSpacing: -0.014em
  heading:
    fontFamily: Inter
    fontSize: 15px
    lineHeight: 22px
    fontWeight: 600
    letterSpacing: -0.01em
  body:
    fontFamily: Inter
    fontSize: 14px
    lineHeight: 20px
    fontWeight: 400
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    lineHeight: 18px
    fontWeight: 400
  label:
    fontFamily: Inter
    fontSize: 12px
    lineHeight: 16px
    fontWeight: 500
  metric-xl:
    fontFamily: Inter
    fontSize: 32px
    lineHeight: 38px
    fontWeight: 600
    letterSpacing: -0.025em
  metric:
    fontFamily: Inter
    fontSize: 20px
    lineHeight: 26px
    fontWeight: 600
    letterSpacing: -0.015em
  mono:
    fontFamily: JetBrains Mono
    fontSize: 12.5px
    lineHeight: 20px
    fontWeight: 400
  mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    lineHeight: 16px
    fontWeight: 400
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 24px
  space-6: 32px
  space-8: 48px
rounded:
  radius-sm: 6px
  radius-md: 8px
  radius-lg: 12px
  radius-xl: 16px
  radius-pill: 999px
shadows:
  shadow-popover-dark: "0 16px 40px rgba(0,0,0,0.6), 0 0 0 1px #2a2a2d"
  shadow-popover-light: "0 12px 32px rgba(17,17,20,0.08), 0 2px 6px rgba(17,17,20,0.04), 0 0 0 1px #ececee"
  shadow-card-dark: "inset 0 1px 0 rgba(255,255,255,0.03)"
  shadow-card-light: "0 1px 2px rgba(17,17,20,0.04)"
  shadow-thumb-dark: "0 1px 2px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.07)"
  shadow-thumb-light: "0 1px 2px rgba(17,17,20,0.10), 0 0 0 1px rgba(17,17,20,0.05)"
---

# Relay — DESIGN.md

Relay is the console for an LLM gateway: every request routed to every provider, what it cost, how long it took, and whether it worked. The interface is a live instrument panel — quiet in its chrome, alive in its data. Numbers are the content. **Every metric owns a hue** (requests violet, spend orange, tokens teal-green, latency gold, errors rose) and that hue follows it from tile to chart to legend, so a glance at colour answers "what am I looking at". The brand hue, Gushwork cobalt, is for action and place: the primary button, the current page, the focus ring.

Use this file as the source of truth when building any Relay screen. Reference tokens by name as CSS custom properties (`var(--surface)`, `var(--space-4)`); never hard-code the hex values.

## The one big idea

A dashboard is a question you ask by touch. The overview is not a wall of equal charts: four **metric tiles are tabs**, and one **hero chart** shows whichever is open, in that metric's hue, with its peak and average stated above it. Pressing a tile answers instantly, and the rest of the page stays quiet around it. Everything else in the system (the Live pill, the jump-to palette, the soft halos on status dots) exists to make that loop feel immediate, never to decorate.

## Colors

Theme is set with `data-theme="dark"` (default) or `data-theme="light"` on `<html>`. Every text pair below holds at least 4.5:1 contrast in both themes. Both themes are neutral, with no blue tint: light is a soft gray canvas (`#f7f7f8`) with white panels; dark is near-black (`#0b0b0c`) with panels one step up.

| Token | Dark | Light | Use |
|---|---|---|---|
| `bg` | `#0b0b0c` | `#f7f7f8` | Page canvas: a soft neutral gray in light, near-black in dark. Panels sit on it in surface. |
| `surface` | `#141415` | `#ffffff` | Cards, panels, the sidebar, the top bar, tables (header row included), chart plot areas, inputs. |
| `surface-raised` | `#1c1c1e` | `#ffffff` | Floating layers: popovers, menus, tooltips, dialogs, drawers, the selected segment. |
| `surface-hover` | `#1a1a1c` | `#f7f7f8` | Hovered rows, nav items and menu items. |
| `surface-sunken` | `#19191b` | `#f1f1f3` | Wells and tracks: the segmented-control track, code and payload blocks, neutral badges, the search field, meter tracks. |
| `border` | `#232326` | `#ececee` | Hairlines: card and table outlines, row dividers, section rules. Barely there by design. |
| `border-strong` | `#2f2f33` | `#dcdce0` | Resting edge of controls a person types into or clicks: inputs, selects, secondary buttons, filter pills. Soft on purpose; the fill, the hover edge and the focus ring identify the control. |
| `border-hover` | `#48484e` | `#c2c2c8` | A control's edge on hover, and a selected chip or tile edge. |
| `ink` | `#ededef` | `#18181b` | Primary text and metric values on every surface (14:1+ both themes). |
| `ink-muted` | `#a1a1a9` | `#56565e` | Secondary text: labels, descriptions, table cells that are not the key column. 6.4:1+ on every surface. |
| `ink-subtle` | `#8a8a92` | `#6b6b73` | Tertiary text: timestamps, axis ticks, placeholders, sub-cent digits. 4.5:1+ on every surface. Never for anything a person must act on. |
| `accent` | `#3568ff` | `#1f5eff` | The brand hue, Gushwork cobalt: primary button fill, selected tile ring, active nav icon, focus. Never a chart series or a status. |
| `on-accent` | `#ffffff` | `#ffffff` | Text and icons on an accent fill (7:1+ dark, 5:1+ light). |
| `accent-ink` | `#8bb0ff` | `#1a4fd6` | Links and accent-coloured text on bg, surface, surface-raised and accent-soft (4.5:1+). |
| `accent-soft` | `#141c33` | `#eef3ff` | Active nav pill, selected segment and row wash, accent badge ground. |
| `focus` | `#8bb0ff` | `#1f5eff` | 2px solid focus ring, offset 2px. 3:1+ on every surface in both themes. |
| `success` | `#4cd48c` | `#147a46` | 2xx status dot and text; under budget; latency within SLO. On bg, surface, success-soft (4.5:1+). Always with an icon or word. |
| `success-soft` | `#0e2a1e` | `#e6f5ec` | Quiet background for success badges. |
| `warning` | `#f2c14e` | `#8f5a00` | 4xx and 429 rate-limit dot and text; budget 80–100%; slow requests. On bg, surface, warning-soft (4.5:1+). Always with an icon or word. |
| `warning-soft` | `#2a2110` | `#fbf2dc` | Quiet background for warning badges. |
| `danger` | `#ff7d85` | `#c0262f` | 5xx and timeouts, budget exceeded, destructive actions. On bg, surface, danger-soft (4.5:1+). Always with an icon or word. |
| `danger-soft` | `#2d1317` | `#fdebed` | Quiet background for danger badges. |
| `danger-solid` | `#d4343b` | `#d4343b` | Fill of the confirm button in a destructive dialog (Revoke, Delete), with on-danger text. Nowhere else. |
| `on-danger` | `#ffffff` | `#ffffff` | Text on danger-solid (5:1). |
| `info` | `#52c7ea` | `#0a6f96` | Neutral notices, cache hits, fallback engaged. A sky cyan, one step away from the cobalt accent. On bg, surface, info-soft (4.5:1+). |
| `info-soft` | `#0d2330` | `#e3f3f9` | Quiet background for info badges. |
| `series-1` | `#9a8cff` | `#6f5cf0` | Metric hue: Requests (violet). Bound to the metric, never cycled, never ranked. |
| `series-2` | `#ff8a4c` | `#e8630f` | Metric hue: Cost and spend (orange). Always this slot, so money reads orange everywhere. |
| `series-3` | `#2dd4a4` | `#0f9f78` | Metric hue: Tokens (teal-green). |
| `series-4` | `#f2b84b` | `#d49a1a` | Metric hue: Latency (gold). Slow requests turn warning, the same family. |
| `series-5` | `#ff6f9f` | `#e0457b` | Metric hue: Errors, or a fifth category (rose). Past five categories, the busiest four keep `series-1…4` and the rest fold into Other. |
| `series-6` | `#b4dc4a` | `#5a8a12` | Metric hue: answer quality (lime). Judge scores (groundedness, gap honesty, task adherence, context relevance) share it; split by line style, not hue. Never a category slot in a breakdown. |
| `series-other` | `#6e6e76` | `#8e8e96` | Other: the categories folded together past the busiest four, in a PieChart or a stacked chart. Neutral, because Other is a remainder, not a category. Never a metric. 3:1+ on surface. |
| `chart-grid` | `#1f1f21` | `#efeff1` | Chart gridlines, dashed and recessive. |
| `chart-axis` | `#2e2e31` | `#dcdce0` | Chart baseline. |

### Rules

- **Surfaces:** page on `bg`. Cards, panels, the sidebar, the top bar, tables (header row included) and inputs on `surface` with a 1px `border` hairline and `shadow-card`. Floating layers (popovers, menus, tooltips, dialogs, drawers) and the selected segment on `surface-raised` with `shadow-popover` or `shadow-thumb`. Hovered rows, nav items and menu items on `surface-hover`. Wells and tracks (segmented-control track, code and payload blocks, neutral badges, the search field, meter tracks) on `surface-sunken`.
- **Text:** `ink` for values and key columns, `ink-muted` for labels and secondary cells, `ink-subtle` for timestamps and axis ticks only.
- **Accent:** Gushwork cobalt, the brand hue. Solid `accent` fill on the primary button (text `on-accent`, one per view) and an on Switch. The current nav item, selected rows, chosen chips and a calendar range use the `accent-soft` wash with `accent-ink` text and no outline. The segmented control's selected option is a neutral raised thumb, not accent. Links are `accent-ink`; the focus ring is solid. Never a chart series, never a status.
- **Metric hues:** `series-1…5` belong to metrics (below). They tint three things only: a chip, a chart mark, a tile's wash. Text never wears a series colour. `series-other` is the neutral of Other in a breakdown, never a metric.
- **Status:** `success` = 2xx / on track; `warning` = 4xx, 429, slow, near budget; `danger` = 5xx, timeouts, over budget; `info` = cache hits, fallback, neutral notices. Status colour stays small and always carries an icon or a word: a 6px dot with a soft halo in HttpStatus, an icon chip in Alerts, text on a soft ground with a hairline of its own hue in Badges.
- **One-hue gradients:** a gradient may fade one hue to the same hue at lower opacity (bar and area fills, a selected tile's wash, the sparkline area). Never two hues; never decorative.
- **Borders are quiet.** `border` is the hairline for cards, tables and rules. `border-strong` is the deliberately soft resting edge of inputs, selects, secondary buttons and filter pills; it darkens to `border-hover` on hover, and focus draws the solid 2px `focus` ring, which is what meets 3:1. Tone never tints a border: alerts, callouts, badges, chips, steps and the current nav item have no coloured outline. Only a selected metric tile's edge takes its hue.

## Data visualization

- Series colours are bound to metrics and never cycled or ranked:

  | Slot | Hue | Metric | Mark |
  |---|---|---|---|
  | `series-1` | violet | Requests | bars |
  | `series-2` | orange | Cost / spend | bars |
  | `series-3` | teal-green | Tokens | bars |
  | `series-4` | gold | Latency (p95, mean) | area |
  | `series-5` | rose | Error rate, or a fifth category | area |
  | `series-6` | lime | Answer quality (judge scores) | line over area |

  A breakdown of one metric by category (see Shares of a whole) is the one place slots go by rank. Past five categories, the busiest four keep `series-1…4` and the rest fold into **Other** in `series-other`. Counts per bucket are bars; values that run on from bucket to bucket (latency, rates) are a line over an area.
- One y-axis per chart. Cost and requests are two charts, never a dual axis.
- Gridlines `chart-grid`, dashed `3 4`; baseline `chart-axis`; tick labels `ink-subtle` in `mono-sm` at 11px. Round axis maxima whose steps are round too (0, 6, 12, 18, 24).
- Bars: `radius-sm` rounded top, flat base, 2px gap, a vertical gradient from the series colour to 50% of it. Lines: 2px, round joins, over a gradient from 38% to 0.
- Hover: a tooltip on `surface-raised` + `shadow-popover` with a swatch of the series colour, the value in 600 weight, the bucket label under it. Bars dim their neighbours to 50%; areas get a dashed crosshair and a dot.
- **Limits live on the chart.** A budget, rate limit or SLO is a dashed `ink-subtle` line (`4 4`) with its label and value at the right end in `ink-muted` 11px/500 ("Hourly cap $90.00"), set with `reference: { value, label }` on BarChart or AreaChart. The axis grows to keep it in view.
- A single number is a tile, not a chart. A single-series chart has no legend: its title names the metric.
- Light theme: `series-3/4/5` marks are under 3:1 on `surface`. The gradient fill and the hero's stated peak carry them; add direct labels or a table view when a chart must stand alone.
- The hero panel states **Peak** (value and bucket) and, for counts only, **Average** over every bucket. A rate or a latency has no honest mean from its buckets: the tile holds the overall figure.

### Shares of a whole: PieChart

A ring that splits one metric over the page's range by one category: requests by model, spend by provider, calls by key.

- **When.** The question is "what share": one metric, one category, one range. Change over time is bars or areas; two ranges or two metrics are two charts or a table; one category is a sentence or a tile ("All 1,284 requests used `gpt-4.1`"); shares close enough that rank matters more than proportion are a ranked bar list (BarChart `layout="rows"`).
- **Form.** A ring, never a solid pie: 176px across in a small card, 240px in a wide one, the hole 64% of the diameter. The hole holds the whole: the total in `metric` (sans 600, tabular figures) over its unit in `label` `ink-muted` ("requests"). No 3D, no exploded slices, no shadows, no labels or leader lines on the ring.
- **Order.** Slices run clockwise from 12 o'clock, largest first, ties by name. **Other** is always last, whatever its size, and **(not set)** takes its place by size.
- **Colour.** A breakdown is the one place slots go by rank: the busiest category takes `series-1`, the next `series-2`, and so on to five. Past five, the busiest four keep `series-1…4` and the rest fold into **Other** in `series-other`, neutral, because Other is a remainder and not a thing. Fills are flat: a gradient on a slice reads as depth. Slices are parted by a 2px gap in the card's `surface`, never an outline. The card's Chip keeps the metric's own hue, and its title names metric and category ("Requests by model"); the hint at the right counts the categories ("7 models").
- **Switches.** A card that can show more than one breakdown puts SegmentedControls at the right of its head, in place of the hint: the measure first (**Requests** / **Spend**), then the category (**Model** / **Vendor**), wrapping under the title in a narrow card. The title and the Chip follow the choice ("Spend by vendor" with the spend Chip); slices re-rank by the measure shown, so colours follow rank, not name. A switch changes the view in place and makes no request. With nothing to show (no priced calls for **Spend**) the card says so in a sentence, never an empty ring.
- **Legend.** Always, beside the ring, dropping under it when the card is narrow, and at most 360px wide so each value stays near its name. One row per slice in slice order: a 10px swatch (3px radius), the name (mono for model, provider and key ids; sans for **Other** and **(not set)**), the value in `ink` 500 with tabular figures, the share in `mono-sm` `ink-muted` to one decimal (`38.4%`). Values and shares are right-aligned columns; long names truncate with a `title`. The legend is the chart's text: the values add up to the total in the hole and the shares to 100%, and a slice too thin to see still has its row.
- **Hover.** A slice under the pointer, or under its legend row, stays full and the others dim to 50%, as bars do. The tooltip sits over the slice on `surface-raised`: swatch, the value in 600, the name, and the share ("38.4% of requests").
- **Motion.** None on load: no sweep, no grow. A new range redraws in place.
- **Contrast.** In light, `series-3/4/5` slices are under 3:1 on `surface`; the legend's numbers carry them. `series-other` holds 3:1 in both themes.

## Typography

Inter for interface text and headline numbers; JetBrains Mono for every ID, model name, provider name, payload and table number. Load both from Google Fonts:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">
```

| Style | Face | Size / line | Weight | Use |
|---|---|---|---|---|
| `display` | Sans | 28px / 36px, -0.022em | 600 | Page title, one per view. |
| `title` | Sans | 18px / 26px, -0.014em | 600 | Section titles outside cards. |
| `heading` | Sans | 15px / 22px, -0.01em | 600 | Card and panel titles, drawer titles. |
| `body` | Sans | 14px / 20px | 400 | Default UI text. |
| `body-sm` | Sans | 13px / 18px | 400 | Captions, helper text, dense tables. |
| `label` | Sans | 12px / 16px | 500 | Stat labels, field labels, table column headers. Sentence case, `ink-muted`. Never uppercase. |
| `metric-xl` | Sans | 32px / 38px, -0.025em | 600 | The hero number of a tile. Tabular figures. |
| `metric` | Sans | 20px / 26px, -0.015em | 600 | Secondary figures: outcomes, meter values. Tabular figures. |
| `mono` | Mono | 12.5px / 20px | 400 | Request IDs, model names, numeric table columns, payloads. |
| `mono-sm` | Mono | 12px / 16px | 400 | Deltas, chart hints, token counts in tight cells. |

Big numbers are sans at 600, set tight, with a lighter `ink-subtle` unit (`$0.0778`, `6.72 s`, `35.44 %`): they are headlines, not code. Everything an engineer may copy is mono. Numeric table columns are right-aligned with tabular figures; their headers stay sans.

## Spacing, radius, elevation

4px grid.

| Token | Value | Use |
|---|---|---|
| `space-1` | 4px | Icon-to-label gap, badge padding-y. |
| `space-2` | 8px | Gap between inline controls; badge padding-x. |
| `space-3` | 12px | Table cell padding-y, button padding-x (sm), icon-to-text in alerts. |
| `space-4` | 16px | Gap between tiles and cards; table cell padding-x. |
| `space-5` | 24px | Card and panel padding; gap between dashboard rows. |
| `space-6` | 32px | Page gutters. |
| `space-8` | 48px | Top of page to first section; empty-state padding. |
| bar height | 56px | `space-8` + `space-2`. Sidebar brand row and TopBar share it (`--bar-height`, defined in components.css). |
| `radius-sm` | 6px | Badges, chart bar ends, chips, kbd. |
| `radius-md` | 8px | Buttons, inputs, segmented control, tooltips, nav items. |
| `radius-lg` | 12px | Cards, tiles, alerts, popovers. |
| `radius-xl` | 16px | The hero panel, dialogs, drawers, the command palette. |
| `radius-pill` | 999px | Status dots, meter tracks, the Live pill, deltas. |

- Cards sit on `bg` with a hairline and `shadow-card`: a top-edge highlight in dark, a hairline lift in light. Never a drop shadow. The thumb of a segmented control or switch takes `shadow-thumb`. Only floating layers (tooltips, menus, popovers, dialogs, drawers, the palette) take `shadow-popover`, over a blurred `bg` scrim at 66–70%.
- Focus: 2px solid `focus` outline, 2px offset, on every interactive element.
- Motion: it answers a touch and nothing else. 120–180 ms, opacity and transform: a tile lifts 1px on hover, a hero chart rises 6px when its metric changes, a drawer slides 24px. The one ambient motion is the Live dot breathing, and a skeleton's shimmer. Live numbers update in place; they do not count up. Everything honours `prefers-reduced-motion`.

## Forms

- **Fields.** TextField, TextArea and Select share one shell: a sentence-case label above, a 32px control on `surface` with the soft edge, a hint under it in `ink-muted` or an error in its place. Use `mono` for anything pasted or copied: IDs, hosts, keys, model names.
- **Choices.** One of a few view options: SegmentedControl. One of a short list in a form: RadioGroup. On or off, applied at once: Switch. Several from a long list, maybe with a limit: CheckList. Several from a searchable set: MultiSelect. A short list of free values: ListField. A value to copy: CopyField.
- **Saving.** A form saved with a button has its primary action at the bottom right (in a Drawer, in its footer). A Switch saves on change.
- **Errors** say what to enter, with an example: "Enter a host name, like api.example.com."

## Overlays

- **Popover** for small editors and menus attached to a control (filters, the account menu, the time range).
- **Dialog** for a question or a short form; **ConfirmDialog** before anything destructive, with a solid red confirm button that repeats the verb.
- **Drawer** for a record's detail or a longer edit form. RequestDrawer is one.
- **CommandPalette** to jump anywhere. One overlay at a time: a Popover inside a Drawer is fine, a Dialog over a Drawer is not.

## Filters and time

- A list page has one row above it: the FilterBar on the left, the time range on the right.
- The time range is a SegmentedControl (1h, 24h, 7d, 30d) on live pages and a TimeRangePicker where any days can be chosen. Every chart, tile and table on the page follows it.

## Layout

**App shell.** A 224px Sidebar on the left, full height and sticky. To its right a column holds a 56px TopBar (sticky, a blurred `surface`, hairline below) over the page. The Sidebar's brand row is the same 56px, so its hairline and the TopBar's read as one line. Page gutters stay `space-6`; nothing in the page column sticks above the TopBar, so sticky offsets add `--bar-height`.

A dashboard reads top to bottom:

1. **Alerts** — most severe first, three at most.
2. **Filter row** — page title left; time range right (and Live, when the page refreshes itself). Everything below follows the range.
3. **Metric tiles** — four: Spend, Requests, p95 latency, Error rate. They are tabs; the first is open.
4. **Hero chart** — the open tile's metric, full width, 288px tall, with any limit drawn on it. Under it, the **InsightCard**: the AI summary of what it shows, with follow-up questions.
5. **Secondary charts** — a 3-up row of small cards, each keyed to its metric's chip (tokens in, tokens out, mean latency).
6. **Outcomes** — one bar split succeeded/failed, then the counts.
7. **Request log** — RequestTable, sticky header, newest first. Row click opens the RequestDrawer.

Gutters `space-6`, rows `space-5`, gap between cards `space-4`, card padding `space-5`. Below 1200px the tiles go two-up.

**Jump to.** Cmd/Ctrl+K opens the command palette from anywhere; the Sidebar's search field is its visible door. It lists every page by group and the "new" actions. Arrow keys move, Enter opens, Esc closes.

**Live.** Pages that are watched, not edited (overview, requests, traces, health, analytics) can refresh themselves every 30 seconds, paused in a hidden tab. The Live pill is the switch: off by default, remembered per browser, so a tab left open does not run its page's queries again every 30 seconds. Off, it names its action, **Turn on live**. Pages with forms never refresh under their author, and show no pill.

## Components

| Component | Purpose | Key props / rules |
|---|---|---|
| **Button** | Actions | `primary` (one per view; accent fill with a top-edge highlight), `secondary` (default; `surface` with the soft `border-strong` edge, `border-hover` on hover), `ghost` (in tables/cards), `danger` (red text on a quiet outline, for a destructive action in a list), `destructive` (solid `danger-solid`, only the confirm button of a ConfirmDialog). Height 32px (`sm` 28px), `radius-md`, sentence-case verb labels. Presses down 1px. |
| **Badge** | State or attribute | Tones `neutral`, `success`, `warning`, `danger`, `info`, `accent`. 22px tall, `radius-sm`; a soft ground and text in the tone's hue, no outline (neutral on `surface-sunken`); status tones always show their icon. |
| **HttpStatus** | Response code | A 6px dot with a 3px soft halo in the status colour + code in mono (`ink`, or the status colour for 4xx/5xx) + reason phrase in `ink-muted`. |
| **SegmentedControl** | Time range | 2–5 terse options (`disabled` while a view has no data). A `surface-sunken` track with no outline; the selected option is a raised thumb (`surface-raised` + `shadow-thumb`, `ink` text); others `ink-muted`. 26px options, at least 40px wide. |
| **Chip** | A metric's key | 28px (`sm` 24px) rounded square, the metric's hue at 15% as ground with no outline, the icon in the hue. Takes its hue from `--hue` on itself or any ancestor. |
| **StatCard** | Headline metric | A tile: chip + sentence-case label, the value in `metric-xl` with an `ink-subtle` unit, a delta pill (success/danger soft ground, arrow, mono) with "vs prev. period", and a sparkline bleeding to the card's bottom edge (a smoothed 2px line over a one-hue area). Given `onSelect` it is a `role="tab"` button: hover lifts it 1px and darkens its edge to `border-hover`; selected adds the metric's hue as a 7% wash fading to `surface` and a border mixed 45% from the hue, no ring. Spend, latency and errors are good when down. |
| **MetricTabs + Hero** | The explorer | MetricTabs is the `role="tablist"` of tiles (arrow keys move and select). Hero is the panel: `radius-xl`, chip + title + one sentence naming what is plotted ("Spend per hour in the last 24h"), Peak and Average on the right, then the chart. Changing tab re-keys the chart so it rises in. |
| **BarChart / AreaChart** | One metric over time | See Data visualization. Tooltip on every chart, ~6 x-labels max. `reference` draws a labelled dashed limit line. |
| **PieChart** | One metric's shares by category | A 176px ring (hole 64%) with the total and its `unit` in the hole, flat slices in rank slots parted by 2px `surface` gaps, Other last in `series-other`, and a legend of swatch, name, value and share beside it. Hover dims the other slices to 50%. Measure and category switches sit at the right of the card head. See Shares of a whole. |
| **BudgetMeter** | Spend vs budget | 6px pill track in `surface-sunken`, fill a `series-2` gradient, a 2px notch at the alert threshold (default 80%), badge "On track / Near limit / Over budget", forecast in `danger` when over. `resetsIn` adds "resets in 22 days" after the percentage. |
| **RequestTable** | Request log | Header row on `surface` in `ink-muted`, sentence case. Columns: Time · Request ID · Model + provider · Status · Latency · Tokens in/out · Cost. IDs truncate at 280px with a `title`; the provider follows the model in `ink-subtle`; numeric columns right-aligned mono; cost is a CostValue; latency ≥ 2 s turns `warning`; hover `surface-hover`, selected `accent-soft`. |
| **Alert** | Page banner | Tones `info`, `success`, `warning`, `danger`. On `surface` with the plain `border` hairline, `radius-lg`; a 28px icon chip in the tone's soft ground; a title stating subject + fact + number, optional detail line and small action button. No coloured left border. |
| **Table** | Static list of rows | Same chrome as RequestTable but rows are not clickable: the key cell holds a link (`accent-ink`). `columns` accepts `{ label, num }` for right-aligned numeric columns. |
| **Sidebar** | Primary navigation | 224px `surface` rail with a hairline right edge. Brand row at bar height (the Gushwork mark, then "Relay" in Inter 600), a jump-to field (`surface-sunken`, search icon, `⌘K` kbd), then every group open: sentence-case headings in `ink-muted`. Items are 32px, `radius-md`, 16px icon in `ink-subtle`; hover `surface-hover`; current page is the `accent-soft` pill with `accent-ink` text and icon at weight 500, no outline, `aria-current="page"`. The list scrolls inside the rail. `footer` pins links under it, above a hairline (`rl-nav-foot`): the docs and the MCP docs, which open in a new tab, end in a 12px up-right arrow in `ink-subtle` and say "(opens in a new tab)" to screen readers. `linkComponent` swaps in a router Link. |
| **TopBar** | Page-column header | 56px, a blurred `surface`, hairline below, sticky, `space-6` side padding. Start: the Live pill (watched pages only), the gateway host in mono 13px and a mono Badge for the environment. Center: `SearchTrigger`, the jump-to field on `surface-sunken` with a `⌘K` hint that opens the CommandPalette. End: the account trigger (Avatar and caret). No page title and no navigation. |
| **LivePill** | Auto-refresh | 28px pill, a plain button (its label changes with the state, so no `aria-pressed`). Off, the default: `surface` with the `border-strong` edge of a secondary button, `ink` text, a 12px play icon in `ink-muted` and the label "Turn on live". On: success text on `success-soft` with a breathing dot, the label "Live" and the accessible name "Live: refreshing every 30 seconds. Select to pause." The caller owns the timer. |
| **CommandPalette** | Jump to | A 560px panel on `surface-raised`, `radius-xl`, `shadow-popover`, over a blurred scrim. Combobox input at bar height, grouped options of 36px rows, the active row in `accent-soft`, a footer of key hints. |
| **Kbd** | Key hint | `rl-kbd`: 20px, `surface-sunken`, hairline, mono 11px. |
| **Avatar** | Who | 28px circle (`lg` 40px), 1px `border`. A photo fills it (`alt=""`, `referrerpolicy="no-referrer"`); without one, or when it fails to load, up to two initials in `accent-ink` on `accent-soft`. |
| **Account menu** | Signed-in user | TopBar trigger: Avatar plus a caret in `ink-subtle`, pill radius. Opens a 320px Popover (`align end`): Avatar `lg`, name with an Admin/Member Badge, email in mono 12px; a separator; `Sign out`. Focus lands on the header, never on an action. Without a session show "Local dev, not signed in" as plain `ink-muted` text. |
| **Popover / Menu** | Floating panel, action list | Popover: `surface-raised`, `border`, `radius-lg`, `shadow-popover`, 120 ms fade; flips edge to stay on screen. Focus moves to the first field (or `data-autofocus`); closes on Esc (focus returns), outside click or Tab out. Menu items are 32px, `radius-sm`, a 16px icon in `ink-subtle`, hover and focus `surface-hover`; a destructive item is `danger`; arrow keys move. |
| **TextField / TextArea / Select** | Form input | Sentence-case `label` above a 32px control on `surface` with the soft `border-strong` edge, `radius-md`; hover darkens it to `border-hover`; focus draws the 2px `focus` ring. `mono` for IDs and keys (TextArea is mono by default). A Select paints its own caret from `ink-muted`. An error swaps the hint for a `danger` line with an icon and sets the edge to `danger`; `reserve` keeps space under the control so a message moves nothing. |
| **EmptyState** | Nothing to show yet | A dashed soft-edged panel on `surface`, `radius-lg`, an optional 36px chip, a 600 title, one or two sentences in `ink-muted`, one optional action. It says what will appear and what to do. |
| **Drawer** | Detail panel | 480px right panel (960px `wide`) on `surface-raised`, rounded on its left edge (`radius-xl`), `shadow-popover`, over a blurred scrim. Optional footer with the actions on the right. Esc, the close button and the scrim dismiss it; focus moves to the close button. 160 ms fade and slide. |
| **Switch** | On or off, applied at once | 32×20px. Off: a filled `border-strong` track with a white thumb on `shadow-thumb`; on: `accent` track, thumb slides right. A disabled switch says why in its hint. In a form saved with a button, use a checkbox or RadioGroup instead. |
| **RadioGroup** | One of a short list | A fieldset of native 14px radios in `accent`, label in `ink`, an optional hint under each in `ink-muted`. Two to six options. |
| **CheckList** | Several from a long list | A bordered `surface` list that scrolls past 400px, a live "3 of 3 selected, limit reached" count; at `max`, unticked rows disable. |
| **MultiSelect** | Search and pick several | A field holding `accent-soft` chips over a floating list (`shadow-popover`); rows can carry a mono `detail` line and a `note`. Arrows, Enter, Backspace, Esc. `inline` keeps the list open inside a Popover; `single` for one value. In the app: `ui/components/multi-select.tsx`. |
| **ListField** | A short list of free values | Removable mono chips on `surface-sunken` over an input and Add button; Enter adds; `validate` returns the error text. |
| **CopyField** | A value to copy | A read-only mono input that selects on focus and a Copy button that reads "Copied" with a check for 2 s, announced to screen readers. |
| **Dialog / ConfirmDialog** | A question or a short form | A native modal `<dialog>`, 440px (720px `wide`), `radius-xl`, `surface-raised`, `shadow-popover` over a blurred scrim, close button top right, a hairline-topped footer. ConfirmDialog: the title names the thing, the text says what happens and whether it can be undone, Cancel is secondary, the confirm button is `destructive` and repeats the verb. `pending` reads "Working"; `error` keeps it open. |
| **PageTabs** | The sections of one page | 40px tabs over a hairline; the open one `accent-ink` with a 2px accent underline; counts mono on `surface-sunken`; a flag for an error (danger icon) or unsaved edits (info dot) on a closed tab. Arrows, Home and End; only the open tab is in the Tab order. |
| **FilterBar / FilterPill** | Filters above a list | One wrapping row: a secondary "Filter" button opens a Menu of fields; each set field is a 28px pill (field name `ink-muted`, value mono `ink`, its own remove button) whose editor opens in a Popover and ends in Apply. A new, unset pill is dashed and reads "Choose". "Clear all" at the far right. In the app: `ui/components/filter-bar.tsx`. |
| **TimeRangePicker / RangeCalendar** | Any whole days | A secondary button naming the range (calendar icon, caret) opening presets beside a calendar; a preset applies on click, a custom range with Apply. Days mono and tabular; the range an `accent-soft` band with ends outlined in `accent-ink`; today underlined; days after today or past the limit disabled. Dates in the viewer's zone. In the app: `ui/components/time-range-picker.tsx` and `calendar.tsx`. |
| **PageSkeleton** | Loading | The page's real title and bones in its own layout (`dashboard`, `table`, `cards`, `editor`), `surface-sunken` with a slow neutral shimmer, one `role="status"`. In the app: `ui/components/page-skeleton.tsx`. |
| **RequestDrawer** | One request in detail | The Drawer with the model (mono 500) and provider (`ink-subtle`) as its title over the id and time in mono 12px; then the HttpStatus; **Cost** (input, cached input, output with token counts, then a 600 Total, each a CostValue, rows split by hairlines); **Timing** (time to first token, total latency); **Request** and **Response** as Payloads. Redact keys and personal data before they reach it. |
| **CostValue** | Money per request | Under $1: four decimals with the last two in `ink-subtle` (`$0.12` + `78`), so cents read first. From $1 up: two decimals. Zero `$0.00`, missing an em dash. Tabular figures. |
| **InsightCard** | AI summary | A card: sparkle Chip + title + scope in `ink-subtle`; the summary at 14px/22px, max 72ch; the provenance line; up to three follow-up pills; the ask box. See *AI in the interface*. |
| **Payload** | JSON, headers, bodies | `surface-sunken`, `radius-md`, mono 12px, scrolls both ways. |
| **JsonEditor** | JSON a person edits (configs, params, templates, cost documents) | The field shell of TextArea around a CodeMirror 6 editor loaded on mount (a plain textarea of the same size until then). Mono 13px/20px; a line-number gutter in `ink-subtle` with fold chevrons, parted by a `border` hairline; the caret's line on `surface-hover` only while focused. Syntax colours as CodeBlock: keys `series-1`, strings `series-3`, numbers and `true`/`false`/`null` `series-4`. A parse error is a wavy `danger` underline on the token, with a `surface-raised` tooltip, and the field's error below. `rows` to `maxRows` lines, then it scrolls; long lines scroll sideways unless `wrap`. Tab indents; Esc then Tab moves on. Read-only and the sunken ground as TextArea. |
| **Skeleton** | Loading | `surface-sunken` blocks the size of what is coming, with a slow neutral shimmer. |
| **Callout** | Note inside documentation | Tones `note`, `tip`, `important`, `warning`, `caution`. On `surface` with the plain `border` hairline, `radius-lg`, a 28px glyph chip in the tone's soft ground, a 600 title. Markdown writes it as a GitHub alert. Quiet: no tinted banner, no coloured left border. |
| **CodeBlock** | Code in documentation | `surface-sunken` card with a hairline and `radius-lg`; an optional title bar on `surface-raised` in mono 12px; the code in mono 13px/21px; a Copy button top right that shows on hover or focus and says "Copied" for 1.6 s. Never black. Syntax colours come from the metric hues: keywords `accent-ink`, strings `series-3`, numbers `series-4`, attributes `series-1`, names `series-2`, meta `series-5`, comments `ink-subtle`. |
| **Tabs** | Same content in several forms (curl, Python, Node) | Text tabs in `ink-muted` on a hairline; the selected tab `accent-ink` with a 2px accent underline. Arrow keys move and select. |
| **Steps** | A task where order matters | A numbered `accent-soft` circle per step, a 1px `border` rail between them, the title weight 500 in `ink`, the body `ink-muted`. |
| **LinkCard** | Documentation home and "where next" | `radius-lg`, hairline, `shadow-card`; a hue-tinted Chip, a 600 title and one sentence. Each documentation section keeps one hue. Hover lifts 1px and darkens the border. |
| **Screenshot** | A real screen in documentation | A figure with a hairline, `radius-xl` and `shadow-card`, a caption under it, a zoom on select, both themes captured and swapped with the page theme. Show no real email, key or customer; redact the text instead. |
| **Diagram** | A flow or a structure in documentation | A card on `surface` with the diagram drawn in the page's own tokens (nodes `surface-raised` with `border-strong`, lines `ink-subtle`, labels `ink`), natural size with horizontal scroll rather than shrunk text, and a one-line caption. Prefer Mermaid text in the source so it can be kept current. |

## AI in the interface

Relay explains its own numbers the way current AI developer consoles do, without turning the dashboard into a chat app.

- **InsightCard**, one per page, directly under the hero chart. Two or three sentences: what changed, why, and what acting on it would save or cost. It quotes only figures that are on the page, with key numbers in 600 weight.
- **Provenance.** Generated text always carries the sparkle Chip (accent) and the line "Generated by Relay at 14:02. Check the figures before acting." in `ink-subtle` 12px. The sparkle icon means "written by AI" and is used for nothing else.
- **Follow-ups.** Up to three suggested questions as 28px pill buttons with a hairline, then an ask box: 40px, `surface-sunken`, a sparkle at the left, a primary 30px send button at the right. Answers open in the same card or a Drawer, never a modal chat.
- **No AI styling.** No gradients, glows, shimmer or purple. The card is a card.

## Documentation

Documentation sites (the Relay docs, API references, guides) use the same tokens, type and voice as the console. Reference implementation: `assets/docs.css` and `examples/docs.html`, a snapshot of the live site in the repository (`docs-site/`).

**Shell.** A sticky header of two rows on a blurred `surface`, hairline below. The 56px top row: brand with a "Docs" pill in `accent-soft`, a **centred search field** (`surface-sunken`, search icon, `⌘K` Kbd, opening the same palette pattern), the page version switch (a SegmentedControl of two icons, a person for **Human** and a robot for **LLM**, named by `aria-label` and a tooltip), links, and a theme switch. The 44px row below it holds the **tabs**, one per part of the docs (Documentation, Console, SDKs, API reference, Admin API, Operate): an icon in the tab's hue, a 500 label in `ink-muted`, and for the current tab `ink` text, the icon on a 15% hue ground and a 2px `accent` underline. On a narrow screen the row scrolls with the current tab centred. Below the header, a 264px sidebar and the article. The theme follows the OS until the reader chooses one; both themes are fully supported.

**Sidebar.** The current tab only. Pages above the groups first, then the groups as accordions: a summary row with a 24px Chip in the tab's hue, a 600 label and a caret that turns when open. The current page's group is open; groups the reader opens or closes stay that way across pages. Pages are items with a 16px icon (console pages use the console's own glyph) and the current page is the `accent-soft` pill. The sidebar becomes a drawer under 900px.

**Hue.** Each tab keeps one hue (Documentation `accent`, Console `series-2`, SDKs `series-5`, API reference `series-4`, Admin API `series-1`, Operate `series-3`), which follows it from the tab to its group chips, the page title's 44px Chip, its home card and its search results. Text never wears it.

**LLM-readable version.** The robot icon (**LLM**) in the top bar replaces the article with the page's `index.md` in a CodeBlock (wrapped, headings and fences tinted), under a card that names it and offers **Copy Markdown** and **Open index.md**. The choice is kept across pages and applied before first paint.

**Article.** A 740px column and a 220px "On this page" rail with the heading being read marked by a 1px accent line (the rail disappears under 1180px). Breadcrumb, a `display` title at 34px, a 17px lead paragraph in `ink-muted`, then prose: `h2` 24px with a hairline above it, `h3` 18px, 15px/26px body at most 72 characters wide, inline code on `surface-sunken` with a hairline, tables in a card with a `surface-raised` header. Heading anchors appear on hover. The title sits beside a 44px Chip with the page icon in the tab's hue. The page ends with Previous and Next cards ("Next in Console" when Next crosses into another tab) and an "Edit this page" link.

**Home.** A hero with the product line at 44px, a one-sentence lead, a primary and a secondary button, and a CodeBlock of one real request beside it; then LinkCards by capability and a diagram of how the pieces fit. No decorative art.

**Reference content.** A long reference is split into short pages, one topic each, never one page of everything. Routes are a **route list**, not a grid: per route a method label (`GET` neutral on `surface-sunken`, writes `accent-soft`/`accent-ink`, `DELETE` `danger-soft`/`danger`, mono 11px), the path in mono 14px with `{params}` in `accent-ink`, then **Body** and **Returns** as label/value rows, one line per status led by the HttpStatus dot (2xx `success`, 4xx `warning`, 5xx `danger`). Each route is in "On this page" with its method label, and an overview lists every route by page. Terms are a definition list (term 600 in a 200px column, definition beside it, hairlines between). Tables are compact: 13px text, 12px headers in `ink-muted` on `surface`, 8px by 12px cells, code that wraps at `.`, `/` and `_`; under 640px each row becomes a card with every value under its column's name. Type declarations in reference code get anchors and rail entries; a type name in reference code is an `accent-ink` link with a dotted underline and a small triangle, and a click opens its definition in place on `surface-sunken` (nested ones on `surface`), with "Defined in" and a close button. Diagrams fit the column with an **Expand** button for full size; long chains are drawn top to bottom so their labels stay readable.

**Search.** The same panel as the console palette at 620px: results with a 28px Chip of the page icon in its tab's hue, the page title, where it sits ("Console / Monitor") and a snippet with the match in `accent-ink`, a footer of key hints. `/` and `⌘K` open it.

**Content.** Say what a thing is or does, then how to use it; sentence case headings; bold UI labels, code in backticks; no marketing words, no emoji. Put a screenshot where words would describe a screen, and a diagram where words would describe a flow. Every screenshot and diagram is kept next to the text it supports and updated with it.

## Content and formatting

- Write like an on-call engineer's note: subject, fact, number. "Support bot has used 92% of its monthly budget" — not "Heads up! You're almost out of budget".
- Sentence case everywhere, labels and column headers included. No emoji, no exclamation marks. Dashboards state facts without "you"; settings and empty states may address the user.
- Name what is plotted in a sentence ("Spend per hour in the last 24h"), not in a dotted string of fragments.
- **Money:** `$1,284.07`; under $1, four decimals (`$0.0654`, `$0.0014`) through CostValue, which dims the last two; zero is `$0.00`.
- **Tokens:** `980`, `1.8k`, `12k`, `1.2M`.
- **Latency:** `842 ms` under 1,000 ms, then `2.31 s`.
- **Deltas:** signed with arrow, one decimal: `+12.4%`, `−6.1%`, followed by "vs prev. period" (error rate: "pts vs prev. period").
- **Time:** relative within the last hour ("12s ago"), then 24-hour absolute (`14:02:11`) in the viewer's zone.
- Model and provider names exactly as the provider spells them, in mono: `claude-sonnet-4`, `gpt-4.1-mini`, `openai`.

## Iconography

No brand icon set. Use the `Icon` component for what it has (check, alert, x, info, up, down, search, spend, tokens, speed, requests, the navigation glyphs); for anything else use Lucide at 16px, 1.5px stroke, round caps and joins, `currentColor`. The mark is the supplied Gushwork logo, unmodified, beside "Relay" in Inter 600.

## Don'ts

- No gradients that cross hues, no glows, no blue-to-purple washes. A gradient is one hue fading to itself, and only on data or a selected tile.
- No cards with coloured left borders. No solid status fills: status is a soft ground, a hairline and an icon.
- No dual-axis charts; no rainbow palettes; never repaint a series when filters change; never let a metric borrow another's hue.
- No solid, 3D or exploded pies; no pie over time, of more than five slices, or of one category; no labels or percentages on the ring; never colour Other as a category.
- No uppercase labels or tracked-out eyebrows above headings.
- Never use colour alone to signal status.
- Never put `ink-subtle` on anything a person must act on.
- Never use `accent` as a chart series or status colour.
- No drop shadows on cards. No count-up animations on live numbers.
