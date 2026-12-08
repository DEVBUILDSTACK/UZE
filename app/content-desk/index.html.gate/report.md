# Design gate report — Content Desk Command Center (§6 self-check)

- Target: app/content-desk/index.html (transplanted verbatim from ~/workspace/ts-spaces/content-desk-command-center/index.html, 100521 bytes, diff-identical)
- Asset: app/content-desk/assets/swoop.png (byte-identical copy of the Space asset, cmp-verified)
- When: 2026-12-08
- Chrome: /home/hatch/.cache/puppeteer/chrome/linux-157.0.8103.78/chrome-linux64/chrome (puppeteer from ~/workspace/mmdc-tools)
- Verdict: PASS
- Failures: none

## (a) Wordmark check
- PASS — Tri-Swoop lockup visually present in header and footer in both screenshots (real assets/swoop.png, .wm-swoop geometry height 0.55em / left -0.437em / top -0.185em, in source).
- PASS — One line at 420px: computed probe at 420px and 1280px returned two .wordmark elements ("UZEmarkets"), white-space: nowrap, single-line heights 27.5px (header, 25px) and 23.09px (footer, 21px).
- PASS — "UZE" in tangerine (#ff6b00) with "markets" in ink (header) / white reversed (footer ink band), visually confirmed.

## (b) Palette audit
- Command: grep -o -i -E '#[0-9a-f]{3,8}\b|rgba?\([^)]+\)|hsla?\([^)]+\)' on the shipped HTML.
- Distinct values found (each once, in :root): #1a1a1a, #f5f2ee, #ff6b00, #FDEEE2, #ddd5c9, #6b655e, #b8b0a4, #ffffff
- PASS — set is exactly the eight house tokens; no rgb/hsl values; no other hex values; no status hues.

## (c) Three-second test at 420px
- PASS — First phone screen carries the wordmark lockup, "CONTENT DESK · ADMIN CONSOLE" eyebrow, Placement switch, the section navigation with Overview active, then the title "The Content Desk Command Center" and its hook ("The Command Center is the ecosystem's performance and analytics solution…"). Nothing else competes; no version numbers, runtimes, or production notes in the first screen.

## (d) Component pass
- PASS — Black pill buttons / selected nav pill (ink, white text, radius 999), white cards with 1px hairline borders and radius 14, hairline dividers, ink band (operational stack / footer) reversing out correctly, creamsicle demonstration band with ink text, tangerine outline tags — all visually confirmed in both screenshots and consistent with §4.

## (e) §6 step-9 FRAME check
- Frame: the module's own admin console — left navigation bar, collapsing/expanding (Collapse control at rail foot; icon rail on desktop, in-flow consolidation on phone at 420px as rendered).
- All ten sections navigable from it: Overview · Performance · Channel Section · Budgets · Advertising · AI & Inference · SysAdmin & Permissions · Guidance · Knowledge Base · Monthly Reviews (all present in nav and as view sections view-overview … view-reviews).
- Placement switch present at top of nav ("Own console" / "C3 hub"); switching reconfigures the same nav into the C3 hub form (Treasury · Talent · Enterprise Services with the Command Center nested beneath it · UZE Intelligence · Settings).
- PASS.

## (f) Content assertions
- "AI Expenditure": grep count 0 — PASS (absent).
- Standalone "Meta channels" block: grep count 0 for "Meta channels" — PASS (absent; Meta sits inside the single consolidated Channel Section card).
- All ten section names present: Overview (3), Performance (6), Channel Section (6), Budgets (10), Advertising (15), AI & Inference (1), SysAdmin & Permissions as "SysAdmin &amp; Permissions" (5), Guidance (13), Knowledge Base (5), Monthly Reviews (5) — PASS.
- X Live Reserved marking: `<h4>X Live</h4><span class="tag reserved">Reserved — not in regular use</span>` — PASS.
- Three money areas each contain a Daily · Weekly · Monthly selector: Budgets #budgetPeriod (Daily/Weekly/Monthly), Advertising #advPeriod (Daily/Weekly/Monthly), AI & Inference #aiPeriod (Daily/Weekly/Monthly), each with projected-beside-realized figures — PASS.
- Demonstration labelling preserved exactly: "Demonstration data. Every figure, handle, and record on this page is sample data…" band present.
- Old-page markers absent in new form: "Loop: gated" 0, "cycle-demo-003" 0.

## Screenshots
- screenshot-420.png (420px, full page) — looked at by builder
- screenshot-1280.png (1280px, full page) — looked at by builder

GATE: PASS
