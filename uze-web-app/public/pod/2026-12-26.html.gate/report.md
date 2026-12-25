# Design gate report

- Target: /home/hatch/workspace/scratch/uzemarkets-clone/apps/uze-web/public/pod/2026-12-26.html
- When: 2026-12-25T02:48:29.842Z
- Chrome: /home/hatch/.cache/puppeteer/chrome/linux-157.0.8103.78/chrome-linux64/chrome
- Verdict: FAIL
- Failures:
  - wordmark not wrap-protected at 420px: "The Price of Money" computes white-space: normal (house rule: white-space: nowrap); rendered lines in this engine: 1.00 at 34px — one line must be guaranteed by the nowrap rule, not by this render's font metrics

```
DESIGN GATE — /home/hatch/workspace/scratch/uzemarkets-clone/apps/uze-web/public/pod/2026-12-26.html

[PASS] palette lint — 6 distinct hex value(s), all house tokens
[OK]   render — screenshot-420.png (420px, full page)
[FAIL] wordmark not wrap-protected at 420px: "The Price of Money" computes white-space: normal (house rule: white-space: nowrap); rendered lines in this engine: 1.00 at 34px — one line must be guaranteed by the nowrap rule, not by this render's font metrics
[PASS] quiet-link check — no raw URL serves as link text
[WARN] axe floor — 1 violation rule(s) at 420px (report-only, see README):
         - color-contrast (serious, 3 node(s)) — Elements must meet minimum color contrast ratio thresholds
[OK]   render — screenshot-1280.png (1280px, full page)

GATE: FAIL — 1 failure(s)
```
