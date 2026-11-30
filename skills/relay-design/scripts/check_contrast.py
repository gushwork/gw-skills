#!/usr/bin/env python3
"""Check Relay colour pairs for WCAG contrast in every theme.

Usage:
  python3 check_contrast.py                     # checks ../assets/tokens.json
  python3 check_contrast.py path/to/tokens.json
  python3 check_contrast.py --pair "#5eead4" "#14171a"   # one ad-hoc pair

Exit code 1 if any required pair fails. Run it after changing any colour token
or before introducing a new text/ground combination.
"""
import json, sys, pathlib

TEXT = 4.5   # body text
MARK = 3.0   # control borders, focus rings, icons, large text

# (foreground, [grounds], minimum)
PAIRS = [
    ("ink",          ["bg", "surface", "surface-raised", "surface-sunken"], TEXT),
    ("ink-muted",    ["bg", "surface", "surface-raised"], TEXT),
    ("ink-subtle",   ["bg", "surface", "surface-raised"], TEXT),
    ("accent-ink",   ["bg", "surface", "surface-raised", "accent-soft"], TEXT),
    ("on-accent",    ["accent"], TEXT),
    ("success",      ["bg", "surface", "success-soft"], TEXT),
    ("warning",      ["bg", "surface", "warning-soft"], TEXT),
    ("danger",       ["bg", "surface", "danger-soft"], TEXT),
    ("info",         ["bg", "surface", "info-soft"], TEXT),
    # border-strong is deliberately soft (Oct 2026): controls are identified by their fill,
    # the border-hover edge and the focus ring, which is what must meet 3:1.
    ("focus",        ["bg", "surface", "surface-raised"], MARK),
    ("accent",       ["bg", "surface"], MARK),
    # Other's pie slice or stack segment sits on the card, beside slices it must be told from.
    ("series-other", ["surface", "surface-raised"], MARK),
    # The quality hue carries judge-score lines and sparklines alone on the card.
    ("series-6",     ["surface", "surface-raised"], MARK),
]

def lum(h):
    h = h.lstrip("#")
    if len(h) == 3: h = "".join(c * 2 for c in h)
    def ch(c):
        c = int(c, 16) / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(h[i:i + 2]) for i in (0, 2, 4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def ratio(a, b):
    hi, lo = sorted((lum(a), lum(b)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)

def main(argv):
    if len(argv) == 4 and argv[1] == "--pair":
        print(f"{ratio(argv[2], argv[3]):.2f}:1")
        return 0
    path = pathlib.Path(argv[1]) if len(argv) > 1 else pathlib.Path(__file__).parent.parent / "assets" / "tokens.json"
    tokens = json.loads(path.read_text())
    themes = [t["id"] for t in tokens["color"]["themes"]]
    first = themes[0]
    values = {}
    for t in tokens["color"]["tokens"]:
        v = t["value"]
        values[t["name"]] = {th: (v if isinstance(v, str) else v.get(th, v.get(first))) for th in themes}
    failures = 0
    for th in themes:
        print(f"\n{th}")
        for fg, grounds, need in PAIRS:
            if fg not in values: continue
            for g in grounds:
                if g not in values: continue
                r = ratio(values[fg][th], values[g][th])
                ok = r >= need
                failures += not ok
                print(f"  {'PASS' if ok else 'FAIL'} {fg:14} on {g:15} {r:5.2f}:1 (need {need})")
    print(f"\n{'All pairs pass.' if not failures else f'{failures} pair(s) fail.'}")
    return 1 if failures else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv))
