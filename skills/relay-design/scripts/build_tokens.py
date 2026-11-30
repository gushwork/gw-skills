#!/usr/bin/env python3
"""Regenerate assets/tokens.css from assets/tokens.json.

Usage:
  python3 build_tokens.py                  # writes ../assets/tokens.css
  python3 build_tokens.py out.css          # writes elsewhere

Edit tokens.json, run this, then check_contrast.py. The motion tokens and the
type-class rules live here, not in the JSON.
"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).parent
SRC = HERE.parent / "assets" / "tokens.json"
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent / "assets" / "tokens.css"

t = json.loads(SRC.read_text())
themes = [x["id"] for x in t["color"]["themes"]]


def themed(tokens, theme):
    first = themes[0]
    rows = []
    for tok in tokens:
        v = tok["value"]
        rows.append((tok["name"], v if isinstance(v, str) else v.get(theme, v.get(first))))
    return rows


def block(selector, theme, indent="  "):
    lines = [f"{selector} {{", f"{indent}color-scheme: {theme};"]
    for name, value in themed(t["color"]["tokens"], theme):
        lines.append(f"{indent}--{name}: {value};")
    for name, value in themed(t["shadow"]["tokens"], theme):
        lines.append(f"{indent}--{name}: {value};")
    lines.append("}")
    return "\n".join(lines)


out = [
    "/* Relay design tokens. Generated from tokens.json by scripts/build_tokens.py: edit that, then regenerate. */",
    '/* Dark is the default theme. Set data-theme="light" or "dark" on <html> to force one; with no attribute, the OS setting decides. */',
    "",
    block(":root,\n[data-theme=\"dark\"]", "dark"),
    "",
    "@media (prefers-color-scheme: light) {",
    "  " + block(":root:not([data-theme])", "light", "    ").replace("\n", "\n  "),
    "}",
    "",
    block("[data-theme=\"light\"]", "light"),
    "",
    ":root {",
]
for group in ("spacing", "radius"):
    for tok in t[group]["tokens"]:
        out.append(f"  --{tok['name']}: {tok['value']};")
for fam, stack in t["type"]["families"].items():
    out.append(f"  --font-{fam}: {stack};")
out += [
    "  --ease: cubic-bezier(0.2, 0.8, 0.2, 1);",
    "  --dur-1: 120ms;",
    "  --dur-2: 180ms;",
    "}",
    "",
]
for group in t["type"]["groups"]:
    for s in group["styles"]:
        props = [f"font-family: var(--font-{group['family']})", f"font-size: {s['fontSize']}", f"line-height: {s['lineHeight']}", f"font-weight: {s['fontWeight']}"]
        if "letterSpacing" in s:
            props.append(f"letter-spacing: {s['letterSpacing']}")
        if group["family"] == "mono" or s["name"].startswith("metric"):
            props.append("font-variant-numeric: tabular-nums")
        out.append(f".{s['name']} {{ {'; '.join(props)}; }}")
OUT.write_text("\n".join(out) + "\n")
print(f"wrote {OUT}")
