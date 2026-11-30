// Relay reference components (React 18+, TypeScript). Forms, overlays and tables match the console (project-zero/ui/components/relay.tsx).
// Copy into the app, import "./tokens.css" and "./components.css" once at the root.
// Styling lives in components.css (rl- classes); these components only choose classes.
import * as React from "react";

type StatusTone = "success" | "warning" | "danger" | "info";
export type Tone = "neutral" | "accent" | StatusTone;
export type Series = "series-1" | "series-2" | "series-3" | "series-4" | "series-5";
export type IconName = "check" | "alert" | "x" | "info" | "up" | "down" | "caret" | "sign-out"
  | "search" | "spend" | "tokens" | "speed" | "requests" | "corner-down-left" | "arrow" | "sparkle" | "send"
  | "organization" | "admins" | "workspaces" | "play";

const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");

/* ---------- Formatters: use these for every number on screen ---------- */

/** $1,284.07 · $0.0654 under $1 · $0.00 for zero */
export function formatCost(usd: number | null | undefined): string {
  if (usd == null) return "—";
  if (usd !== 0 && Math.abs(usd) < 1) return "$" + usd.toFixed(4);
  return "$" + usd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 980 · 1.8k · 12k · 1.2M · 12M */
export function formatTokens(n: number | null | undefined): string {
  if (n == null) return "—";
  if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + "k";
  return String(n);
}

/** 842 ms · 2.31 s */
export function formatLatency(ms: number | null | undefined): string {
  if (ms == null) return "—";
  return ms >= 1000 ? (ms / 1000).toFixed(2) + " s" : Math.round(ms) + " ms";
}

/** +12.4% · −6.1% · 0.0% */
export function formatDelta(pct: number): string {
  return (pct > 0 ? "+" : pct < 0 ? "−" : "") + Math.abs(pct).toFixed(1) + "%";
}

/* ---------- Icon: 16px grid, 1.5 stroke, currentColor ---------- */

const PATHS: Record<IconName, string> = {
  check: "M3.5 8.5l3 3 6-7",
  alert: "M8 5v4M8 11.5v.01M7.1 2.3L1.6 12a1 1 0 0 0 .9 1.5h11a1 1 0 0 0 .9-1.5L8.9 2.3a1 1 0 0 0-1.8 0z",
  x: "M4.5 4.5l7 7M11.5 4.5l-7 7",
  info: "M8 7v4.5M8 4.5v.01M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z",
  up: "M8 12.5v-9M4.5 7L8 3.5 11.5 7",
  down: "M8 3.5v9M4.5 9L8 12.5 11.5 9",
  caret: "M4.5 6.5L8 10l3.5-3.5",
  "sign-out": "M6 14H3.33A1.33 1.33 0 0 1 2 12.67V3.33A1.33 1.33 0 0 1 3.33 2H6M10.67 11.33L14 8l-3.33-3.33M14 8H6",
  search: "M7.33 12.67a5.33 5.33 0 1 0 0-10.67 5.33 5.33 0 0 0 0 10.67zM14 14l-2.9-2.9",
  spend: "M8 1.33v13.34M11.33 4.33H6.33a2 2 0 0 0 0 4h3.34a2 2 0 0 1 0 4H4.67",
  tokens: "M8 1.33L1.33 4.67 8 8l6.67-3.33L8 1.33zM1.33 11.33L8 14.67l6.67-3.34M1.33 8L8 11.33 14.67 8",
  speed: "M8 9.33l2.67-2.67M2.23 12.67a6.67 6.67 0 1 1 11.54 0",
  requests: "M2 3.33h.01M2 8h.01M2 12.67h.01M5.33 3.33h8.67M5.33 8h8.67M5.33 12.67h8.67",
  "corner-down-left": "M13.33 3.33v4a1.33 1.33 0 0 1-1.33 1.34H2.67M5.33 5.33L2.67 8l2.66 2.67",
  arrow: "M3.5 8h9M9 4.5L12.5 8 9 11.5",
  sparkle: "M8 1.8l1.4 3.8 3.8 1.4-3.8 1.4L8 12.2 6.6 8.4 2.8 7l3.8-1.4zM12.8 11l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z",
  send: "M8 13V3M4 7l4-4 4 4",
  // Lucide building-2: the organization, the level above every workspace.
  organization: "M6.67 8h2.67M6.67 5.33h2.67M9.33 14v-2a1.33 1.33 0 0 0-2.67 0v2M4 6.67H2.67a1.33 1.33 0 0 0-1.33 1.33v4.67a1.33 1.33 0 0 0 1.33 1.33h10.67a1.33 1.33 0 0 0 1.33-1.33V6a1.33 1.33 0 0 0-1.33-1.33H12M4 14V3.33a1.33 1.33 0 0 1 1.33-1.33h5.33a1.33 1.33 0 0 1 1.33 1.33V14",
  // Lucide shield-check: the organization's admins.
  admins: "M13.33 8.67c0 3.33-2.33 5-5.11 5.97a.67 .67 0 0 1-.45-.01C5 13.67 2.67 12 2.67 8.67V4a.67 .67 0 0 1 .67-.67c1.33 0 3-.8 4.16-1.81a.78 .78 0 0 1 1.01 0C9.67 2.54 11.33 3.33 12.67 3.33a.67 .67 0 0 1 .67 .67zM6 8l1.33 1.33 2.67-2.67",
  // Lucide boxes: every workspace.
  workspaces: "M1.98 8.61A1.33 1.33 0 0 0 1.33 9.75v2.16a1.33 1.33 0 0 0 .65 1.14l2 1.2a1.33 1.33 0 0 0 1.37 0L8 12.67V9L4.67 7 1.98 8.61zM4.67 11l-3.16-1.9M4.67 11L8 9M4.67 11v3.45M8 9v3.67l2.65 1.59a1.33 1.33 0 0 0 1.37 0l2-1.2a1.33 1.33 0 0 0 .65-1.14v-2.16a1.33 1.33 0 0 0-.65-1.14L11.33 7 8 9zM11.33 11L8 9M11.33 11l3.16-1.9M11.33 11v3.45M5.31 2.95A1.33 1.33 0 0 0 4.67 4.09V7L8 9l3.33-2V4.09a1.33 1.33 0 0 0-.65-1.14l-2-1.2a1.33 1.33 0 0 0-1.37 0l-2 1.2zM8 5.33L4.84 3.43M8 5.33l3.16-1.9M8 9V5.33",
  // Lucide play: start something that runs until it is stopped, such as Live.
  play: "M4 2l9.33 6L4 14z",
};
const SERIES_ICON: Record<Series, IconName> = { "series-1": "requests", "series-2": "spend", "series-3": "tokens", "series-4": "speed", "series-5": "alert" };
const TONE_ICON: Record<StatusTone, IconName> = { success: "check", warning: "alert", danger: "x", info: "info" };

export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}

/* ---------- Button ---------- */

export const Button = React.forwardRef<HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" | "destructive"; size?: "md" | "sm" }>(
  function Button({ variant = "secondary", size = "md", className, ...rest }, ref) {
    return <button ref={ref} type="button" {...rest} className={cx("rl-btn", `rl-btn-${variant}`, size === "sm" && "rl-btn-sm", className)} />;
  });

/* ---------- Badge ---------- */

export function Badge({ tone = "neutral", icon, mono, children }:
  { tone?: Tone; icon?: IconName | false; mono?: boolean; children?: React.ReactNode }) {
  const name = icon === false ? null : icon ?? (tone in TONE_ICON ? TONE_ICON[tone as StatusTone] : null);
  return (
    <span className={cx("rl-badge", `rl-badge-${tone}`, mono && "rl-badge-mono")}>
      {name && <Icon name={name} size={12} />}
      {children}
    </span>
  );
}

/* ---------- HttpStatus ---------- */

const STATUS_TEXT: Record<number, string> = {
  200: "OK", 201: "Created", 400: "Bad request", 401: "Unauthorized", 403: "Forbidden", 404: "Not found",
  408: "Timeout", 413: "Too large", 429: "Rate limited", 500: "Server error", 502: "Bad gateway",
  503: "Unavailable", 504: "Gateway timeout",
};

export function statusTone(code: number | "timeout"): Tone {
  if (code === "timeout" || code >= 500) return "danger";
  if (code >= 400) return "warning";
  if (code >= 200 && code < 300) return "success";
  return "neutral";
}

/** Quiet status: 6px dot + code (mono) + reason phrase. No fill. */
export function HttpStatus({ code, showText = true }: { code: number | "timeout"; showText?: boolean }) {
  const text = code === "timeout" ? "Timeout" : showText ? STATUS_TEXT[code] : undefined;
  return (
    <span className={cx("rl-status", `rl-status-${statusTone(code)}`)}>
      <span className="rl-status-dot" aria-hidden />
      <span className="rl-status-code">{code === "timeout" ? "—" : code}</span>
      {text && <span>{text}</span>}
    </span>
  );
}

/* ---------- SegmentedControl (the global time range) ---------- */

export function SegmentedControl<T extends string>({ options, value, defaultValue, onChange, label = "Time range", disabled }:
  { options: T[]; value?: T; defaultValue?: T; onChange?: (v: T) => void; label?: string; disabled?: boolean }) {
  const [inner, setInner] = React.useState<T>(defaultValue ?? options[0]);
  const current = value ?? inner;
  return (
    <div className="rl-seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" disabled={disabled} aria-pressed={o === current} onClick={() => { setInner(o); onChange?.(o); }}>{o}</button>
      ))}
    </div>
  );
}

/** The tab id an arrow, Home or End key moves to, or null for any other key. */
function tabAfterKey<T extends string>(ids: T[], current: T, key: string): T | null {
  const i = ids.indexOf(current);
  if (key === "ArrowRight") return ids[(i + 1) % ids.length];
  if (key === "ArrowLeft") return ids[(i - 1 + ids.length) % ids.length];
  if (key === "Home") return ids[0];
  if (key === "End") return ids[ids.length - 1];
  return null;
}

/* ---------- PageTabs: the sections of one page, as an underlined tab list ---------- */

export type PageTab<T extends string> = {
  id: T; label: string;
  /** A number shown after the label, such as how many rules the tab holds. */
  count?: number | null;
  /** Something to see on a tab that is not open: edits not saved yet, or a value that fails validation. */
  flag?: "error" | "unsaved" | null;
};

/**
 * A tab list with the ARIA tab pattern: one tab in the Tab order, arrows, Home and End move and open. It renders only the list.
 * The page keeps each panel mounted and hides the closed ones, as `id="${idBase}-panel-${tab}"` with `role="tabpanel"` and
 * `aria-labelledby="${idBase}-tab-${tab}"`.
 */
export function PageTabs<T extends string>({ tabs, value, onChange, label, idBase }:
  { tabs: PageTab<T>[]; value: T; onChange: (id: T) => void; label: string; idBase: string }) {
  const refs = React.useRef(new Map<T, HTMLButtonElement>());
  const ids = tabs.map((t) => t.id);
  return (
    <div className="rl-pagetabs" role="tablist" aria-label={label}>
      {tabs.map((t) => (
        <button key={t.id} type="button" role="tab" id={`${idBase}-tab-${t.id}`} aria-selected={t.id === value}
          aria-controls={`${idBase}-panel-${t.id}`} tabIndex={t.id === value ? 0 : -1}
          ref={(el) => { if (el) refs.current.set(t.id, el); else refs.current.delete(t.id); }}
          onClick={() => onChange(t.id)}
          onKeyDown={(e) => {
            const next = tabAfterKey(ids, value, e.key);
            if (next === null) return;
            e.preventDefault();
            onChange(next);
            refs.current.get(next)?.focus();
          }}>
          {t.label}
          {t.count != null && <span className="rl-pagetab-count">{t.count.toLocaleString("en-US")}</span>}
          {t.flag === "error" && <span className="rl-pagetab-flag is-error" title="Has errors"><Icon name="alert" size={14} /><span className="rl-sr">Has errors</span></span>}
          {t.flag === "unsaved" && <span className="rl-pagetab-flag" title="Unsaved changes"><span className="rl-pagetab-dot" /><span className="rl-sr">Unsaved changes</span></span>}
        </button>
      ))}
    </div>
  );
}

/* ---------- Sparkline: a smoothed line over a one-hue area. Fills its container's width. ---------- */

export function Sparkline({ data, series = "series-1", height = 44, className }:
  { data: number[]; series?: Series; height?: number; className?: string }) {
  const id = React.useId().replace(/:/g, "");
  if (data.length < 2) return null;
  const pad = 4, min = Math.min(...data), range = Math.max(...data) - min;
  const pts = data.map((v, i) => [
    (i * 100) / (data.length - 1),
    range === 0 ? height / 2 : pad + (1 - (v - min) / range) * (height - pad * 2),
  ]);
  const f = (n: number) => n.toFixed(2);
  let line = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    line += ` Q${f(pts[i][0])} ${f(pts[i][1])} ${f(mx)} ${f(my)}`;
  }
  const last = pts[pts.length - 1];
  line += ` L${f(last[0])} ${f(last[1])}`;
  const hue = `var(--${series})`;
  return (
    <svg className={cx("rl-spark", className)} width="100%" height={height} viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: hue, stopOpacity: 0.34 }} />
          <stop offset="1" style={{ stopColor: hue, stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path className="rl-spark-area" d={`${line} L100 ${height} L0 ${height} Z`} fill={`url(#${id})`} />
      <path d={line} style={{ stroke: hue }} />
    </svg>
  );
}

/* ---------- StatCard: a metric tile. With `onSelect` it is a tab that picks what a chart below shows. ---------- */

export function StatCard({ label, value, unit, delta, goodWhen = "up", deltaLabel = "vs prev. period", trend, series, icon, selected, onSelect, controls, id }: {
  label: string; value: React.ReactNode; unit?: string; delta?: number; goodWhen?: "up" | "down";
  deltaLabel?: string; trend?: number[]; series?: Series;
  /** The chip beside the label. Defaults to the glyph of the metric the series is bound to. */
  icon?: IconName;
  /** Tab mode: the tile is a button, `selected` is the open tab, `controls` is the id of the panel it drives. */
  selected?: boolean; onSelect?: () => void; controls?: string; id?: string;
}) {
  let deltaEl: React.ReactNode = null;
  if (delta != null) {
    const flat = delta === 0, up = delta > 0, good = goodWhen === "down" ? !up : up;
    deltaEl = (
      <>
        <span className={cx("rl-delta", flat ? "rl-delta-flat" : good ? "rl-delta-good" : "rl-delta-bad")}>
          {!flat && <Icon name={up ? "up" : "down"} size={12} />}
          {formatDelta(delta)}
        </span>
        <span className="rl-stat-note">{deltaLabel}</span>
      </>
    );
  }
  const chipIcon = icon ?? (series ? SERIES_ICON[series] : undefined);
  const style = series ? ({ "--hue": `var(--${series})` } as React.CSSProperties) : undefined;
  const content = (
    <>
      <span className="rl-stat-head">
        {chipIcon && <span className="rl-chip rl-chip-sm" style={style} aria-hidden><Icon name={chipIcon} /></span>}
        <span className="rl-label">{label}</span>
      </span>
      <span className="rl-stat-value">{value}{unit && <span className="rl-stat-unit">{unit}</span>}</span>
      <span className="rl-stat-foot">{deltaEl}</span>
      {trend && trend.length > 1 ? <Sparkline className="rl-stat-spark" data={trend} series={series} /> : <span className="rl-stat-spark-gap" aria-hidden />}
    </>
  );
  if (!onSelect) return <div className="rl-card rl-stat" style={style}>{content}</div>;
  return (
    <button type="button" role="tab" id={id} aria-selected={!!selected} aria-controls={controls} tabIndex={selected ? 0 : -1}
      className="rl-card rl-stat rl-tile" style={style} onClick={onSelect}>
      {content}
    </button>
  );
}

/* ---------- BudgetMeter ---------- */

export function BudgetMeter({ spent, budget, label = "Monthly budget", warnAt = 80, forecast, resetsIn }:
  { spent: number; budget: number; label?: string; warnAt?: number; forecast?: number; resetsIn?: string }) {
  const pct = budget > 0 ? (spent / budget) * 100 : 0;
  const [tone, word] = pct >= 100 ? ["danger", "Over budget"] as const
    : pct >= warnAt ? ["warning", "Near limit"] as const : ["success", "On track"] as const;
  return (
    <div className="rl-meter">
      <div className="rl-meter-head"><span className="rl-label">{label}</span><Badge tone={tone}>{word}</Badge></div>
      <div>
        <span className="metric">{formatCost(spent)}</span>
        <span style={{ color: "var(--ink-subtle)", fontSize: 13 }}> of {formatCost(budget)}</span>
      </div>
      <div className="rl-meter-track" role="meter" aria-label={`${label} used`}
        aria-valuemin={0} aria-valuemax={budget} aria-valuenow={spent}>
        <div className="rl-meter-fill" style={{ width: `${Math.min(pct, 100)}%` }} />
        <div className="rl-meter-mark" style={{ left: `calc(${warnAt}% - 1px)` }} title={`Alert at ${warnAt}%`} />
      </div>
      <div className="rl-meter-foot">
        <span className="rl-num">{pct.toFixed(0)}% used{resetsIn && ` · resets in ${resetsIn}`}</span>
        {forecast != null && (
          <span>Forecast <span className="rl-num" style={{ color: forecast > budget ? "var(--danger)" : "var(--ink)" }}>{formatCost(forecast)}</span></span>
        )}
      </div>
    </div>
  );
}

/* ---------- Charts: hand-rolled SVG. Bars for counts per bucket, AreaChart for rates and latencies. ---------- */

const STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8];

/** The smallest round axis maximum at or above `max` whose `segments` equal steps are round numbers too. */
function niceTop(max: number, segments: number): number {
  const raw = max / segments, pow = 10 ** Math.floor(Math.log10(raw));
  return (STEPS.find((s) => s * pow >= raw) ?? 10) * pow * segments;
}

type ChartProps = {
  data: { label: string; value: number }[]; series?: Series; format?: (v: number) => string; tickFormat?: (v: number) => string;
  height?: number; label: string; segments?: number;
  /** A dashed limit line (budget, cap, SLO), labelled at the right. The axis grows to keep it in view. */
  reference?: { value: number; label: string };
};

/** The width the chart is drawn at: its container's, so ticks keep their shape at any size. */
function useWidth(): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(600);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(Math.round(entry.contentRect.width), 120)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}

function useChart({ data, height = 160, segments = 2, width, reference }: Pick<ChartProps, "data" | "height" | "segments" | "reference"> & { width: number }) {
  const W = width, padL = 48, padB = 20, padT = 8, iw = W - padL, ih = height - padB - padT;
  const max = Math.max(0, reference?.value ?? 0, ...data.map((d) => d.value)) || 1;
  const top = niceTop(max, segments);
  const ticks = Array.from({ length: segments + 1 }, (_, i) => (top / segments) * i);
  const every = Math.ceil(data.length / 6);
  const yOf = (v: number) => padT + ih - (v / top) * ih;
  return { W, padL, padB, padT, iw, ih, top, ticks, every, yOf, height };
}

function RefLine({ c, reference, format }: { c: ReturnType<typeof useChart>; reference?: ChartProps["reference"]; format: (v: number) => string }) {
  if (!reference) return null;
  const y = c.yOf(reference.value);
  return (
    <g className="ref">
      <line x1={c.padL} x2={c.W} y1={y} y2={y} />
      <text x={c.W} y={y - 6} textAnchor="end">{reference.label} {format(reference.value)}</text>
    </g>
  );
}

function Grid({ c, tick }: { c: ReturnType<typeof useChart>; tick: (v: number) => string }) {
  return (
    <>
      {c.ticks.map((t, i) => (
        <g key={i}>
          <line className={i === 0 ? "axis" : "grid"} x1={c.padL} x2={c.W} y1={c.yOf(t)} y2={c.yOf(t)} />
          <text className="tick" x={c.padL - 8} y={c.yOf(t) + 4} textAnchor="end">{tick(t)}</text>
        </g>
      ))}
    </>
  );
}

export function BarChart({ data, series = "series-1", format = String, tickFormat, height = 160, label, segments = 2, reference }: ChartProps) {
  const [hover, setHover] = React.useState(-1);
  const [ref, width] = useWidth();
  const gradient = `rl-grad-${React.useId().replace(/:/g, "")}`;
  const c = useChart({ data, height, segments, width, reference });
  const bw = c.iw / Math.max(data.length, 1), gap = 2, hue = `var(--${series})`;
  return (
    <div ref={ref} className={cx("rl-chart", hover >= 0 && "is-hover")} style={{ "--tip-hue": hue } as React.CSSProperties}>
      <svg viewBox={`0 0 ${c.W} ${height}`} height={height} role="img" aria-label={label}>
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: hue, stopOpacity: 1 }} />
            <stop offset="1" style={{ stopColor: hue, stopOpacity: 0.5 }} />
          </linearGradient>
        </defs>
        <Grid c={c} tick={tickFormat ?? format} />
        {data.map((d, i) => {
          const h = Math.max((d.value / c.top) * c.ih, d.value > 0 ? 2 : 0);
          const x = c.padL + i * bw + gap / 2, y = c.padT + c.ih - h, w = bw - gap, r = Math.min(6, w / 2, h);
          const base = c.padT + c.ih;
          const path = `M${x} ${base}V${y + r}Q${x} ${y} ${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${base}Z`;
          return (
            <g key={i}>
              <path className={cx("bar", i === hover && "on")} d={path} fill={`url(#${gradient})`} />
              {i % c.every === 0 && <text className="tick" x={x + w / 2} y={height - 4} textAnchor="middle">{d.label}</text>}
              <rect className="hit" x={c.padL + i * bw} y={c.padT} width={bw} height={c.ih}
                onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)} />
            </g>
          );
        })}
        <RefLine c={c} reference={reference} format={format} />
      </svg>
      {hover >= 0 && (
        <div className="rl-tip" style={{ left: `${((c.padL + (hover + 0.5) * bw) / c.W) * 100}%`, top: `${(c.yOf(data[hover].value) / height) * 100}%` }}>
          <b>{format(data[hover].value)}</b>{data[hover].label}
        </div>
      )}
    </div>
  );
}

/** A smoothed line over a one-hue area, for values that run on from bucket to bucket. */
export function AreaChart({ data, series = "series-4", format = String, tickFormat, height = 160, label, segments = 2, reference }: ChartProps) {
  const [hover, setHover] = React.useState(-1);
  const [ref, width] = useWidth();
  const gradient = `rl-grad-${React.useId().replace(/:/g, "")}`;
  const c = useChart({ data, height, segments, width, reference });
  const hue = `var(--${series})`;
  const step = c.iw / Math.max(data.length - 1, 1);
  const pts = data.map((d, i) => [c.padL + i * step, c.yOf(d.value)]);
  let line = pts.length ? `M${pts[0][0]} ${pts[0][1]}` : "";
  for (let i = 1; i < pts.length - 1; i++) line += ` Q${pts[i][0]} ${pts[i][1]} ${(pts[i][0] + pts[i + 1][0]) / 2} ${(pts[i][1] + pts[i + 1][1]) / 2}`;
  if (pts.length > 1) line += ` L${pts[pts.length - 1][0]} ${pts[pts.length - 1][1]}`;
  const base = c.padT + c.ih;
  return (
    <div ref={ref} className={cx("rl-chart", hover >= 0 && "is-hover")} style={{ "--tip-hue": hue } as React.CSSProperties}>
      <svg viewBox={`0 0 ${c.W} ${height}`} height={height} role="img" aria-label={label}>
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: hue, stopOpacity: 0.38 }} />
            <stop offset="1" style={{ stopColor: hue, stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        <Grid c={c} tick={tickFormat ?? format} />
        {pts.length > 1 && <path d={`${line} L${pts[pts.length - 1][0]} ${base} L${pts[0][0]} ${base}Z`} fill={`url(#${gradient})`} />}
        <path className="area-line" d={line} style={{ stroke: hue }} />
        {hover >= 0 && <line className="cross" x1={pts[hover][0]} x2={pts[hover][0]} y1={c.padT} y2={base} />}
        {data.map((d, i) => (
          <g key={i}>
            {i % c.every === 0 && <text className="tick" x={pts[i][0]} y={height - 4} textAnchor="middle">{d.label}</text>}
            <rect className="hit" x={pts[i][0] - step / 2} y={c.padT} width={step} height={c.ih}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)} />
          </g>
        ))}
        <RefLine c={c} reference={reference} format={format} />
      </svg>
      {hover >= 0 && (
        <>
          <span className="rl-dot" style={{ left: `${(pts[hover][0] / c.W) * 100}%`, top: `${(pts[hover][1] / height) * 100}%` }} />
          <div className="rl-tip" style={{ left: `${(pts[hover][0] / c.W) * 100}%`, top: `${(pts[hover][1] / height) * 100}%` }}>
            <b>{format(data[hover].value)}</b>{data[hover].label}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- PieChart: shares of one whole as a ring ---------- */

/** One slice: its name, value and colour (its rank's series slot, or series-other for Other); `mono` for an id such as a model. */
export type Slice = { label: string; value: number; series: Series | "series-other"; mono?: boolean };

/** A ring segment from angle a0 to a1 (radians, clockwise from 12 o'clock) between radii r0 and r1 around (c, c). */
function ringPath(c: number, r0: number, r1: number, a0: number, a1: number): string {
  const a = a0 + Math.min(a1 - a0, Math.PI * 2 - 1e-4), large = a - a0 > Math.PI ? 1 : 0;
  const at = (r: number, t: number) => `${(c + r * Math.sin(t)).toFixed(2)} ${(c - r * Math.cos(t)).toFixed(2)}`;
  return `M${at(r1, a0)}A${r1} ${r1} 0 ${large} 1 ${at(r1, a)}L${at(r0, a)}A${r0} ${r0} 0 ${large} 0 ${at(r0, a0)}Z`;
}

/**
 * Shares of one whole (requests by model, spend by provider) as a ring with the total in its hole, beside a legend that
 * gives each slice's value and share. Pass slices largest first with Other last; they run clockwise from 12 o'clock.
 */
export function PieChart({ data, format = String, size = 176, label, unit }: {
  data: Slice[]; format?: (v: number) => string; size?: number; label: string;
  /** Names the total in the hole and the share in the tooltip: "requests". */
  unit: string;
}) {
  const [hover, setHover] = React.useState(-1);
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const share = (v: number) => (total > 0 ? `${((v / total) * 100).toFixed(1)}%` : "0.0%");
  const c = size / 2, r0 = c * 0.64;
  let turned = 0;
  const arcs = data.map((d) => {
    const a0 = turned;
    turned += total > 0 ? (d.value / total) * Math.PI * 2 : 0;
    return [a0, turned];
  });
  const mid = hover >= 0 ? (arcs[hover][0] + arcs[hover][1]) / 2 : 0;
  const hoverOn = (i: number) => ({ onMouseEnter: () => setHover(i), onMouseLeave: () => setHover(-1) });
  return (
    <div className="rl-pie">
      <div className={cx("rl-chart rl-pie-ring", hover >= 0 && "is-hover")} style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} role="img" aria-label={label}>
          {data.map((d, i) => arcs[i][1] > arcs[i][0] && (
            <path key={d.label} className={cx("slice", i === hover && "on")} d={ringPath(c, r0, c, arcs[i][0], arcs[i][1])}
              style={{ fill: `var(--${d.series})` }} {...hoverOn(i)} />
          ))}
        </svg>
        <div className="rl-pie-total" aria-hidden><span className="metric">{format(total)}</span><span className="label">{unit}</span></div>
        {hover >= 0 && (
          <div className="rl-tip" style={{
            left: c + c * 0.82 * Math.sin(mid), top: c - c * 0.82 * Math.cos(mid), "--tip-hue": `var(--${data[hover].series})`,
          } as React.CSSProperties}>
            <b>{format(data[hover].value)}</b>
            <span className={cx(data[hover].mono && "mono-sm")}>{data[hover].label}</span>
            {share(data[hover].value)} of {unit}
          </div>
        )}
      </div>
      <ul className="rl-pie-legend">
        {data.map((d, i) => (
          <li key={d.label} className={cx(i === hover && "on")} {...hoverOn(i)}>
            <i style={{ background: `var(--${d.series})` }} aria-hidden />
            <span className={cx("name", d.mono && "mono-sm")} title={d.label}>{d.label}</span>
            <b>{format(d.value)}</b>
            <span className="share mono-sm">{share(d.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- RequestTable ---------- */

export interface RequestRow {
  id: string; time: string; model: string; provider?: string; status: number | "timeout";
  latency: number; tokensIn: number; tokensOut: number; cost: number;
}

export function RequestTable({ rows, onSelect, slowMs = 2000 }:
  { rows: RequestRow[]; onSelect?: (row: RequestRow) => void; slowMs?: number }) {
  const [selected, setSelected] = React.useState<string | null>(null);
  return (
    <div className="rl-table-wrap">
      <table className="rl-table rl-table-dense">
        <thead>
          <tr>
            <th>Time</th><th>Request</th><th>Model</th><th>Status</th>
            <th className="num">Latency</th><th className="num">Tokens in / out</th><th className="num">Cost</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} aria-selected={selected === r.id} onClick={() => { setSelected(r.id); onSelect?.(r); }}>
              <td className="sub rl-num">{r.time}</td>
              <td className="key key-id" title={r.id}>{r.id}</td>
              <td><span style={{ color: "var(--ink)" }}>{r.model}</span>{r.provider && <span className="sub provider">{r.provider}</span>}</td>
              <td><HttpStatus code={r.status} /></td>
              <td className={cx("num", r.latency >= slowMs && "slow")}>{formatLatency(r.latency)}</td>
              <td className="num">{formatTokens(r.tokensIn)}<span className="sub"> / </span>{formatTokens(r.tokensOut)}</td>
              <td className="num" style={{ color: "var(--ink)" }}><CostValue value={r.cost} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Alert ---------- */

export function Alert({ tone = "info", title, action, children }:
  { tone?: StatusTone; title: React.ReactNode; action?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className={cx("rl-alert", `rl-alert-${tone}`)} role={tone === "danger" ? "alert" : "status"}>
      <span className="rl-alert-icon"><Icon name={TONE_ICON[tone]} /></span>
      <div className="rl-alert-body">
        <div className="rl-alert-title">{title}</div>
        {children && <div className="rl-alert-text">{children}</div>}
      </div>
      {action}
    </div>
  );
}

/* ---------- Table: static list of rows (RequestTable is for the request log) ---------- */

/** With `onSort`, every header is a sort button; `sort.column` indexes `columns`. Sorting the rows is the caller's job. */
export function Table({ columns, children, sort, onSort }: {
  columns: Array<string | { label: string; num?: boolean }>; children: React.ReactNode;
  sort?: { column: number; dir: "ascending" | "descending" }; onSort?: (column: number) => void;
}) {
  return (
    <div className="rl-table-wrap">
      <table className="rl-table rl-table-static">
        <thead>
          <tr>
            {columns.map((c, i) => {
              const col = typeof c === "string" ? { label: c } : c;
              const dir = sort?.column === i ? sort.dir : undefined;
              if (!onSort) return <th key={col.label} className={cx(col.num && "num")}>{col.label}</th>;
              const mark = <span className="rl-th-sort-mark">{dir && <Icon name={dir === "ascending" ? "up" : "down"} size={12} />}</span>;
              return (
                <th key={col.label} className={cx(col.num && "num")} aria-sort={dir}>
                  <button type="button" className="rl-th-sort" onClick={() => onSort(i)}>
                    {col.num && mark}{col.label}{!col.num && mark}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/* ---------- Sidebar: primary navigation, grouped. Pass `linkComponent` to use a router Link. ---------- */

export interface NavItem { href: string; label: string; icon?: IconName; active?: boolean }

export function Sidebar({ sections, linkComponent, label = "Primary", search }:
  { sections: Array<{ label?: string; items: NavItem[] }>; linkComponent?: React.ElementType; label?: string;
    /** A control between the brand row and the groups: the command palette trigger. */
    search?: React.ReactNode }) {
  const baseId = React.useId();
  const LinkEl = linkComponent ?? "a";
  return (
    <nav className="rl-nav" aria-label={label}>
      <div className="rl-nav-brand">Relay</div>
      {search && <div className="rl-nav-search-wrap">{search}</div>}
      <div className="rl-nav-scroll">
        {sections.map((section, i) => {
          const headingId = `${baseId}-${i}`;
          return (
            <div key={section.label ?? i} className="rl-nav-section" role="group" aria-labelledby={section.label ? headingId : undefined}>
              {section.label && <span className="rl-nav-section-label" id={headingId}>{section.label}</span>}
              {section.items.map((item) => (
                <LinkEl key={item.href} href={item.href} className="rl-nav-item" aria-current={item.active ? "page" : undefined}>
                  {item.icon && <Icon name={item.icon} />}
                  <span className="rl-nav-item-label">{item.label}</span>
                </LinkEl>
              ))}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

/* ---------- TopBar: one 56px bar across the page column, level with the Sidebar's brand row. ---------- */

export function TopBar({ start, center, end }: { start?: React.ReactNode; center?: React.ReactNode; end?: React.ReactNode }) {
  return (
    <header className="rl-topbar">
      <div className="rl-topbar-start">{start}</div>
      {center && <div className="rl-topbar-center">{center}</div>}
      <div className="rl-topbar-end">{end}</div>
    </header>
  );
}

/* ---------- Avatar: a photo, or the initials of `name` when there is none or it fails to load. ---------- */

export function initialsOf(name: string): string {
  const words = name.split(/[\s._-]+/).filter(Boolean);
  return words.slice(0, 2).map((word) => word[0]).join("").toUpperCase();
}

export function Avatar({ name, src, size = "md" }: { name: string; src?: string | null; size?: "md" | "lg" }) {
  const [failed, setFailed] = React.useState(false);
  return (
    <span className={cx("rl-avatar", size === "lg" && "rl-avatar-lg")}>
      {src && !failed
        // Google serves profile photos only to requests without a referrer.
        ? <img src={src} alt="" width={40} height={40} referrerPolicy="no-referrer" onError={() => setFailed(true)} />
        : <span aria-hidden>{initialsOf(name) || "?"}</span>}
    </span>
  );
}

/* ---------- TextField / Select ---------- */

interface FieldProps {
  label: string; hint?: React.ReactNode; error?: React.ReactNode;
  /** Lines of space kept under the control for the hint or error, so one appearing moves nothing. An error longer than that is cut with an ellipsis. */
  reserve?: number;
}

function FieldShell({ label, hint, error, reserve, id, children }: FieldProps & { id: string; children: React.ReactNode }) {
  const message = error
    ? <span className="rl-field-error" id={`${id}-error`}><Icon name="x" size={12} /><span className="rl-field-error-text" title={typeof error === "string" ? error : undefined}>{error}</span></span>
    : hint ? <span className="rl-field-hint" id={`${id}-hint`}>{hint}</span> : null;
  return (
    <div className="rl-field">
      <label className="rl-label" htmlFor={id}>{label}</label>
      {children}
      {reserve ? <div className="rl-field-slot" style={{ minHeight: `${reserve * 16}px` }}>{message}</div> : message}
    </div>
  );
}

export function TextField({ label, hint, error, reserve, mono, className, ...rest }:
  FieldProps & React.InputHTMLAttributes<HTMLInputElement> & { mono?: boolean }) {
  const id = React.useId();
  return (
    <FieldShell label={label} hint={hint} error={error} reserve={reserve} id={id}>
      <input {...rest} id={id} aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cx("rl-input", mono && "rl-input-mono", className)} />
    </FieldShell>
  );
}

export function Select({ label, hint, error, reserve, options, mono, className, ...rest }:
  FieldProps & React.SelectHTMLAttributes<HTMLSelectElement> & { options: Array<{ value: string; label: string }>; mono?: boolean }) {
  const id = React.useId();
  return (
    <FieldShell label={label} hint={hint} error={error} reserve={reserve} id={id}>
      <select {...rest} id={id} aria-invalid={error ? true : undefined}
        className={cx("rl-select", mono && "rl-input-mono", className)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </FieldShell>
  );
}

export function TextArea({ label, hint, error, reserve, className, ...rest }:
  FieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = React.useId();
  return (
    <FieldShell label={label} hint={hint} error={error} reserve={reserve} id={id}>
      <textarea {...rest} id={id} aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cx("rl-textarea", className)} />
    </FieldShell>
  );
}

/* ---------- EmptyState ---------- */

export function EmptyState({ title, action, icon, children }:
  { title: React.ReactNode; action?: React.ReactNode; icon?: IconName; children?: React.ReactNode }) {
  return (
    <div className="rl-empty">
      {icon && <span className="rl-chip" aria-hidden><Icon name={icon} size={18} /></span>}
      <div className="rl-empty-title">{title}</div>
      {children && <div className="rl-empty-text">{children}</div>}
      {action}
    </div>
  );
}

/* ---------- Drawer: 480px right-hand panel, 960px when wide. Esc and the scrim close it. ---------- */

export function Drawer({ open, title, onClose, children, flush, wide }:
  { open: boolean; title: React.ReactNode; onClose: () => void; children?: React.ReactNode;
    /** No padding or scrolling on the body: the children lay out the panel themselves (a list over a pinned detail). */
    flush?: boolean;
    /** 960px, for a form beside the document it is filled from. */
    wide?: boolean }) {
  const closeRef = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    // A control inside the drawer that handles Esc itself (a list box closing) marks the event handled.
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !e.defaultPrevented) onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <>
      <div className="rl-drawer-scrim" onClick={onClose} aria-hidden />
      <aside className={cx("rl-drawer", wide && "rl-drawer-wide")} role="dialog" aria-modal="true" aria-label={typeof title === "string" ? title : undefined}>
        <header className="rl-drawer-head">
          <span className="heading">{title}</span>
          <Button ref={closeRef} variant="ghost" size="sm" onClick={onClose} aria-label="Close">
            <Icon name="x" />
          </Button>
        </header>
        <div className={cx("rl-drawer-body", flush && "rl-drawer-body-flush")}>{children}</div>
      </aside>
    </>
  );
}

/** Payloads, JSON, headers: `surface-sunken`, mono. */
export function Payload({ children }: { children: React.ReactNode }) {
  return <pre className="rl-payload">{children}</pre>;
}

/* ---------- Switch: a checkbox with role="switch". Accent only when on. ---------- */

export function Switch({ label, hint, checked, onChange, disabled, hideLabel, name }: {
  label: string; hint?: React.ReactNode; checked: boolean; onChange?: (checked: boolean) => void;
  disabled?: boolean; hideLabel?: boolean; name?: string;
}) {
  const id = React.useId();
  return (
    <div className="rl-switch-field">
      <label className={cx("rl-switch", disabled && "is-disabled")} htmlFor={id}>
        <input id={id} name={name} type="checkbox" role="switch" className="rl-switch-input" checked={checked} disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)} aria-describedby={hint ? `${id}-hint` : undefined} />
        <span className="rl-switch-track" aria-hidden><span className="rl-switch-thumb" /></span>
        <span className={cx("rl-switch-label", hideLabel && "rl-sr")}>{label}</span>
      </label>
      {hint && <span className="rl-field-hint" id={`${id}-hint`}>{hint}</span>}
    </div>
  );
}

/* ---------- RadioGroup: a fieldset of native radios ---------- */

export function RadioGroup<T extends string>({ label, name, options, value, onChange, disabled }: {
  label: string; name: string; value: T; onChange: (value: T) => void; disabled?: boolean;
  options: Array<{ value: T; label: string; hint?: React.ReactNode }>;
}) {
  return (
    <fieldset className="rl-radio-group" disabled={disabled}>
      <legend className="rl-label">{label}</legend>
      {options.map((o) => (
        <label key={o.value} className="rl-radio">
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
          <span className="rl-radio-text">
            <span>{o.label}</span>
            {o.hint && <span className="rl-field-hint">{o.hint}</span>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

/* ---------- ListField: edit a list of short mono values (hosts, header names) ---------- */

export function ListField({ label, hint, items, onChange, validate, placeholder, emptyText = "None", disabled }: {
  label: string; hint?: React.ReactNode; items: string[]; onChange: (items: string[]) => void;
  /** Returns an error message, or null to accept. Receives the trimmed value. */
  validate?: (value: string, items: string[]) => string | null;
  placeholder?: string; emptyText?: string; disabled?: boolean;
}) {
  const id = React.useId();
  const [draft, setDraft] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const add = () => {
    const value = draft.trim();
    if (!value) return;
    const problem = validate?.(value, items) ?? null;
    if (problem) return setError(problem);
    onChange([...items, value]);
    setDraft("");
    setError(null);
  };
  return (
    <FieldShell label={label} hint={hint} error={error} id={id}>
      <ul className="rl-list" aria-label={`Current ${label.toLowerCase()}`}>
        {items.length === 0 && <li className="rl-list-empty">{emptyText}</li>}
        {items.map((item, i) => (
          <li key={item + i} className="rl-list-item">
            <span className="rl-list-value">{item}</span>
            <button type="button" className="rl-list-remove" disabled={disabled} aria-label={`Remove ${item}`}
              onClick={() => onChange(items.filter((_, j) => j !== i))}>
              <Icon name="x" size={12} />
            </button>
          </li>
        ))}
      </ul>
      <div className="rl-list-add">
        <input id={id} className="rl-input rl-input-mono" value={draft} placeholder={placeholder} disabled={disabled}
          autoComplete="off" spellCheck={false} aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          onChange={(e) => { setDraft(e.target.value); setError(null); }}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} />
        <Button size="sm" onClick={add} disabled={disabled || !draft.trim()}>Add</Button>
      </div>
    </FieldShell>
  );
}

/* ---------- CopyField: a read-only mono value with a copy button ---------- */

export function CopyField({ label, value, hint }: { label: string; value: string; hint?: React.ReactNode }) {
  const id = React.useId();
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      (document.getElementById(id) as HTMLInputElement | null)?.select();
    }
  };
  return (
    <FieldShell label={label} hint={hint} id={id}>
      <div className="rl-copy">
        <input id={id} readOnly value={value} className="rl-input rl-input-mono" spellCheck={false}
          onFocus={(e) => e.currentTarget.select()} aria-describedby={hint ? `${id}-hint` : undefined} />
        <Button onClick={copy}>{copied ? <><Icon name="check" />Copied</> : "Copy"}</Button>
      </div>
      <span className="rl-sr" aria-live="polite">{copied ? "Copied to clipboard" : ""}</span>
    </FieldShell>
  );
}

/* ---------- Dialog: a native modal <dialog>. Esc and Cancel close it. ---------- */

export function Dialog({ open, title, onClose, children, footer, wide }: {
  open: boolean; title: React.ReactNode; onClose: () => void; children?: React.ReactNode; footer?: React.ReactNode;
  /** 720px instead of 440px, for side-by-side field lists. */
  wide?: boolean;
}) {
  const ref = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();
  React.useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} className={wide ? "rl-dialog rl-dialog-wide" : "rl-dialog"} aria-labelledby={titleId}
      onCancel={(e) => { e.preventDefault(); onClose(); }}>
      {open && (
        <>
          <header className="rl-dialog-head"><h2 id={titleId} className="heading">{title}</h2></header>
          <div className="rl-dialog-body">{children}</div>
          {footer && <footer className="rl-dialog-foot">{footer}</footer>}
        </>
      )}
    </dialog>
  );
}

/** A yes/no question before a destructive step. `error` shows under the text and keeps the dialog open. */
export function ConfirmDialog({ open, title, children, confirmLabel, tone = "danger", pending, error, onConfirm, onCancel }: {
  open: boolean; title: React.ReactNode; children?: React.ReactNode; confirmLabel: string;
  tone?: "danger" | "primary"; pending?: boolean; error?: string | null; onConfirm: () => void; onCancel: () => void;
}) {
  return (
    <Dialog open={open} title={title} onClose={onCancel}
      footer={
        <>
          <Button onClick={onCancel} disabled={pending}>Cancel</Button>
          <Button variant={tone === "danger" ? "destructive" : "primary"} onClick={onConfirm} disabled={pending}>{pending ? "Working" : confirmLabel}</Button>
        </>
      }>
      {children && <div className="rl-dialog-text">{children}</div>}
      {error && <div className="rl-field-error" role="alert" style={{ marginTop: "var(--space-3)" }}><Icon name="x" size={12} />{error}</div>}
    </Dialog>
  );
}

/* ---------- CheckList: a scrolling list of checkboxes. At `max`, unticked rows are disabled. ---------- */

export interface CheckListItem { id: string; label: React.ReactNode; hint?: React.ReactNode }

/** `selected` may hold ids that are not in `items` (filtered out); they count towards `max` and are kept. */
export function CheckList({ label, items, selected, onChange, max, emptyText = "Nothing to show." }: {
  label: string; items: CheckListItem[]; selected: string[]; onChange: (ids: string[]) => void;
  max?: number; emptyText?: string;
}) {
  const labelId = React.useId();
  const chosen = new Set(selected);
  const full = max != null && selected.length >= max;
  const toggle = (id: string, on: boolean) => {
    if (on && !chosen.has(id) && !full) onChange([...selected, id]);
    if (!on && chosen.has(id)) onChange(selected.filter((s) => s !== id));
  };
  return (
    <div className="rl-checklist" role="group" aria-labelledby={labelId}>
      <div className="rl-checklist-head">
        <span className="rl-label" id={labelId}>{label}</span>
        <span className="rl-checklist-count" aria-live="polite">
          <span className="rl-num">{selected.length}</span>{max != null && <> of <span className="rl-num">{max}</span></>} selected{full && ", limit reached"}
        </span>
      </div>
      {items.length === 0 ? (
        <div className="rl-checklist-empty">{emptyText}</div>
      ) : (
        <ul className="rl-checklist-list">
          {items.map((item) => {
            const on = chosen.has(item.id);
            return (
              <li key={item.id}>
                <label className={cx("rl-checklist-item", !on && full && "is-disabled")}>
                  <input type="checkbox" checked={on} disabled={!on && full} onChange={(e) => toggle(item.id, e.target.checked)} />
                  <span className="rl-checklist-text">
                    <span className="rl-checklist-label">{item.label}</span>
                    {item.hint && <span className="rl-checklist-hint">{item.hint}</span>}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}


/* ---------- Chip: a metric's key, a small tinted square holding its icon in the metric's hue ---------- */

export function Chip({ icon, series, size = "md" }: { icon: IconName; series?: Series; size?: "sm" | "md" }) {
  return (
    <span className={cx("rl-chip", size === "sm" && "rl-chip-sm")} style={series ? ({ "--hue": `var(--${series})` } as React.CSSProperties) : undefined} aria-hidden>
      <Icon name={icon} />
    </span>
  );
}

/* ---------- MetricTabs + Hero: tiles that pick the metric, and the one big chart they drive ---------- */

/** Wrap StatCards that have `onSelect`. Arrow keys move between tabs; the caller owns which one is selected. */
export function MetricTabs({ children, label = "Metric" }: { children: React.ReactNode; label?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step || !ref.current) return;
    event.preventDefault();
    const tabs = Array.from(ref.current.querySelectorAll<HTMLElement>('[role="tab"]'));
    const i = tabs.findIndex((t) => t === document.activeElement);
    const next = tabs[(i + step + tabs.length) % tabs.length];
    next?.focus();
    next?.click();
  };
  return <div ref={ref} className="explorer-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>{children}</div>;
}

/** The hero panel: metric chip, title, a sentence saying what is plotted, peak and average, then the chart. */
export function Hero({ title, subtitle, icon, series, peak, average, children, id, labelledBy }: {
  title: string; subtitle: string; icon: IconName; series: Series;
  peak?: { value: string; at: string }; average?: string; children: React.ReactNode; id?: string; labelledBy?: string;
}) {
  return (
    <section className="rl-card rl-hero" style={{ "--hue": `var(--${series})` } as React.CSSProperties} id={id} role={labelledBy ? "tabpanel" : undefined} aria-labelledby={labelledBy}>
      <div className="rl-hero-head">
        <div className="rl-hero-title">
          <Chip icon={icon} series={series} />
          <div><h2 className="heading">{title}</h2><span className="rl-hero-sub">{subtitle}</span></div>
        </div>
        {peak && average && (
          <dl className="rl-hero-facts">
            <div><dt>Peak</dt><dd>{peak.value}<small>{peak.at}</small></dd></div>
            <div><dt>Average</dt><dd>{average}</dd></div>
          </dl>
        )}
      </div>
      <div className="rl-hero-body">{children}</div>
    </section>
  );
}

/* ---------- LivePill: whether the page refreshes itself. Off by default. The caller owns the timer. ---------- */

/** Off, it names its action ("Turn on live"); on, the green pill with the breathing dot. The label changes with the state, so it is a plain button. */
export function LivePill({ on, onToggle, everySeconds = 30 }: { on: boolean; onToggle: () => void; everySeconds?: number }) {
  if (on) {
    return (
      <button type="button" className="rl-live is-on" onClick={onToggle}
        aria-label={`Live: refreshing every ${everySeconds} seconds. Select to pause.`} title={`Refreshing every ${everySeconds} seconds. Select to pause.`}>
        <span className="rl-live-dot" aria-hidden />
        Live
      </button>
    );
  }
  return (
    <button type="button" className="rl-live" onClick={onToggle} title={`Refresh this page every ${everySeconds} seconds.`}>
      <Icon name="play" size={12} />
      Turn on live
    </button>
  );
}

/* ---------- CommandPalette: jump anywhere by typing. The caller owns `open` and opens it on Cmd/Ctrl+K. ---------- */

export interface Command { label: string; href: string; icon: IconName; group: string; hint?: string }

export function CommandPalette({ open, onClose, commands, onSelect }: {
  open: boolean; onClose: () => void; commands: Command[]; onSelect: (command: Command) => void;
}) {
  const [query, setQuery] = React.useState("");
  const [index, setIndex] = React.useState(0);
  const listId = React.useId();
  React.useEffect(() => { if (open) { setQuery(""); setIndex(0); } }, [open]);
  if (!open) return null;
  const needle = query.trim().toLowerCase();
  const matches = needle ? commands.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(needle)) : commands;
  const active = Math.min(index, Math.max(matches.length - 1, 0));
  const onKeyDown = (event: React.KeyboardEvent) => {
    const n = Math.max(matches.length, 1);
    if (event.key === "Escape") { event.preventDefault(); onClose(); }
    else if (event.key === "ArrowDown") { event.preventDefault(); setIndex((active + 1) % n); }
    else if (event.key === "ArrowUp") { event.preventDefault(); setIndex((active - 1 + n) % n); }
    else if (event.key === "Enter" && matches[active]) { event.preventDefault(); onSelect(matches[active]); }
  };
  return (
    <div className="rl-cmd-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="rl-cmd" role="dialog" aria-modal="true" aria-label="Jump to" onKeyDown={onKeyDown}>
        <div className="rl-cmd-field">
          <Icon name="search" size={18} />
          <input className="rl-cmd-input" autoFocus value={query} placeholder="Jump to a page or action" role="combobox" aria-expanded="true"
            aria-controls={listId} autoComplete="off" spellCheck={false} onChange={(e) => { setQuery(e.target.value); setIndex(0); }} />
          <span className="rl-kbd">Esc</span>
        </div>
        {matches.length === 0 ? (
          <div className="rl-cmd-empty">Nothing matches “{query}”.</div>
        ) : (
          <ul className="rl-cmd-list" id={listId} role="listbox">
            {matches.map((command, i) => (
              <React.Fragment key={command.href + command.label}>
                {(i === 0 || matches[i - 1].group !== command.group) && <li className="rl-cmd-group" role="presentation">{command.group}</li>}
                <li role="presentation">
                  <button type="button" role="option" aria-selected={i === active} className="rl-cmd-item" tabIndex={-1}
                    onMouseMove={() => setIndex(i)} onClick={() => onSelect(command)}>
                    <Icon name={command.icon} /><span className="rl-cmd-label">{command.label}</span>
                    {command.hint && <span className="rl-cmd-hint">{command.hint}</span>}
                  </button>
                </li>
              </React.Fragment>
            ))}
          </ul>
        )}
        <div className="rl-cmd-foot">
          <span><span className="rl-kbd">↑</span><span className="rl-kbd">↓</span> to move</span>
          <span><span className="rl-kbd"><Icon name="corner-down-left" size={12} /></span> to open</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Documentation pieces: Callout, CodeBlock, Tabs, Steps, LinkCard ---------- */

const CALLOUT_TITLE = { note: "Note", tip: "Tip", important: "Important", warning: "Warning", caution: "Caution" } as const;

/** A boxed note: a glyph chip in the tone's soft ground, a hairline mixed from the tone. Markdown writes it as a GitHub alert. */
export function Callout({ tone = "note", title, children }:
  { tone?: keyof typeof CALLOUT_TITLE; title?: string; children?: React.ReactNode }) {
  return (
    <aside className={cx("rl-callout", `rl-callout-${tone}`)} role="note">
      <span className="rl-callout-icon" aria-hidden />
      <div className="rl-callout-body"><strong className="rl-callout-title">{title ?? CALLOUT_TITLE[tone]}</strong>{children}</div>
    </aside>
  );
}

/** A code card: optional title bar, the code in mono, a Copy button that shows on hover or focus. */
export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [done, setDone] = React.useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); } catch { return; }
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };
  return (
    <div className="rl-code">
      {title && <div className="rl-code-title">{title}</div>}
      <button type="button" className="rl-code-copy" onClick={copy} aria-label="Copy code" data-done={done ? "" : undefined}>{done ? "Copied" : "Copy"}</button>
      <pre><code>{code}</code></pre>
    </div>
  );
}

/** Text tabs over panels; the selected tab takes accent-ink and a 2px accent underline. */
export function Tabs({ tabs }: { tabs: { label: string; content: React.ReactNode }[] }) {
  const [selected, setSelected] = React.useState(0);
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (selected + step + tabs.length) % tabs.length;
    setSelected(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="rl-doc-tabs">
      <div className="rl-doc-tab-list" role="tablist" onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button key={tab.label} ref={(node) => { refs.current[i] = node; }} type="button" role="tab" className="rl-doc-tab"
            aria-selected={i === selected} tabIndex={i === selected ? 0 : -1} onClick={() => setSelected(i)}>{tab.label}</button>
        ))}
      </div>
      <div className="rl-doc-tab-panel" role="tabpanel">{tabs[selected]?.content}</div>
    </div>
  );
}

/** Numbered steps on a rail, for tasks where the order matters. */
export function Steps({ items }: { items: { title: string; body?: React.ReactNode }[] }) {
  return (
    <div className="rl-steps">
      <ol>{items.map((step, i) => (
        <li key={i}><strong>{step.title}</strong>{step.body && <div className="rl-step-body">{step.body}</div>}</li>
      ))}</ol>
    </div>
  );
}

/** A link card: a hue-tinted chip, a title and one line. `hue` is a series slot or "accent". */
export function LinkCard({ href, title, text, icon = "arrow", hue = "accent" }:
  { href: string; title: string; text?: string; icon?: IconName; hue?: Series | "accent" }) {
  return (
    <a className="rl-link-card" href={href}>
      <span className="rl-chip" style={{ "--hue": `var(--${hue})` } as React.CSSProperties} aria-hidden><Icon name={icon} /></span>
      <strong>{title}</strong>
      {text && <span>{text}</span>}
    </a>
  );
}

/* ---------- CostValue: under $1, four decimals with the last two dimmed ---------- */

/** Dollars the Relay way: `$0.12` with a dim `78`; from $1 up, plain two decimals. */
export function CostValue({ value }: { value: number | null | undefined }) {
  if (value == null) return <span className="rl-cost">—</span>;
  if (value !== 0 && Math.abs(value) < 1) {
    const s = value.toFixed(4);
    return <span className="rl-cost">${s.slice(0, -2)}<span className="rl-cost-tail">{s.slice(-2)}</span></span>;
  }
  return <span className="rl-cost">{formatCost(value)}</span>;
}

/* ---------- InsightCard: an AI summary of the page, labelled, with follow-ups ---------- */

export function InsightCard({ title = "Summary", scope, generatedAt, suggestions = [], onAsk, placeholder = "Ask about these numbers", children }: {
  title?: string; scope?: string; generatedAt?: string; suggestions?: string[];
  onAsk?: (question: string) => void; placeholder?: string; children: React.ReactNode;
}) {
  const [question, setQuestion] = React.useState("");
  const ask = (text: string) => { if (text.trim() && onAsk) onAsk(text.trim()); setQuestion(""); };
  return (
    <section className="rl-card rl-insight" aria-label={title}>
      <div className="rl-insight-head">
        <Chip icon="sparkle" size="sm" />
        <h2 className="rl-card-title">{title}</h2>
        {scope && <span className="rl-insight-scope">{scope}</span>}
      </div>
      <p className="rl-insight-text">{children}</p>
      {generatedAt && <p className="rl-insight-foot">Generated by Relay at {generatedAt}. Check the figures before acting.</p>}
      {onAsk && suggestions.length > 0 && (
        <div className="rl-insight-chips">
          {suggestions.slice(0, 3).map((s) => <button key={s} type="button" className="rl-insight-chip" onClick={() => ask(s)}>{s}</button>)}
        </div>
      )}
      {onAsk && (
        <form className="rl-ask" onSubmit={(e) => { e.preventDefault(); ask(question); }}>
          <Icon name="sparkle" />
          <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={placeholder} aria-label="Ask Relay" />
          <Button type="submit" variant="primary" size="sm" className="rl-ask-send" aria-label="Ask"><Icon name="send" /></Button>
        </form>
      )}
    </section>
  );
}

/* ---------- RequestDrawer: one request's cost, timing and payloads, in the Drawer ---------- */

export interface RequestDetail extends RequestRow {
  cachedTokens?: number; costIn: number; costOut: number; costCached?: number; ttft?: number; request?: string; response?: string;
}

function KeyValues({ rows }: { rows: Array<[string, React.ReactNode, string?] | null | false | undefined> }) {
  return (
    <dl className="rl-kv">
      {rows.filter(Boolean).map((row, i) => {
        const [k, v, cls] = row as [string, React.ReactNode, string?];
        return <div key={i} className={cls}><dt>{k}</dt><dd>{v}</dd></div>;
      })}
    </dl>
  );
}

export function RequestDrawer({ request: r, open, onClose }: { request: RequestDetail | null; open: boolean; onClose: () => void }) {
  if (!r) return null;
  return (
    <Drawer open={open} onClose={onClose} title={
      <span className="rl-reqd-title">
        <span><span className="rl-reqd-model">{r.model}</span>{r.provider && <span className="rl-reqd-provider">{r.provider}</span>}</span>
        <span className="rl-reqd-id">{r.id}{r.time && ` · ${r.time}`}</span>
      </span>
    }>
      <div className="rl-reqd-body">
        <div><HttpStatus code={r.status} /></div>
        <section>
          <h3 className="rl-reqd-h">Cost</h3>
          <KeyValues rows={[
            [`Input, ${formatTokens(r.tokensIn)} tokens`, <CostValue value={r.costIn} />],
            r.cachedTokens ? [`Cached input, ${formatTokens(r.cachedTokens)} tokens`, <CostValue value={r.costCached ?? 0} />] : null,
            [`Output, ${formatTokens(r.tokensOut)} tokens`, <CostValue value={r.costOut} />],
            ["Total", <CostValue value={r.cost} />, "total"],
          ]} />
        </section>
        <section>
          <h3 className="rl-reqd-h">Timing</h3>
          <KeyValues rows={[r.ttft != null && ["Time to first token", formatLatency(r.ttft)], ["Total latency", formatLatency(r.latency)]]} />
        </section>
        {r.request && <section><h3 className="rl-reqd-h">Request</h3><Payload>{r.request}</Payload></section>}
        {r.response && <section><h3 className="rl-reqd-h">Response</h3><Payload>{r.response}</Payload></section>}
      </div>
    </Drawer>
  );
}
