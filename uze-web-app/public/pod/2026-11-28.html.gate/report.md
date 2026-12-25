# Design gate report

- Target: /home/hatch/workspace/scratch/uzemarkets-clone/apps/uze-web/public/pod/2026-11-28.html
- When: 2026-12-25T01:41:01.279Z
- Chrome: /home/hatch/.cache/puppeteer/chrome/linux-157.0.8103.78/chrome-linux64/chrome
- Verdict: FAIL
- Failures:
  - wordmark not wrap-protected at 420px: "The Alternative Core Economy" computes white-space: normal (house rule: white-space: nowrap); rendered lines in this engine: 2.00 at 32px — one line must be guaranteed by the nowrap rule, not by this render's font metrics

```
DESIGN GATE — /home/hatch/workspace/scratch/uzemarkets-clone/apps/uze-web/public/pod/2026-11-28.html

[PASS] palette lint — 9 distinct hex value(s), all house tokens
[OK]   render — screenshot-420.png (420px, full page)
[FAIL] wordmark not wrap-protected at 420px: "The Alternative Core Economy" computes white-space: normal (house rule: white-space: nowrap); rendered lines in this engine: 2.00 at 32px — one line must be guaranteed by the nowrap rule, not by this render's font metrics
[PASS] quiet-link check — no raw URL serves as link text
[WARN] axe floor — 2 violation rule(s) at 420px (report-only, see README):
         - color-contrast (serious, 7 node(s)) — Elements must meet minimum color contrast ratio thresholds
         - label-content-name-mismatch (serious, 1 node(s)) — Elements must have their visible text as part of their accessible name
[OK]   render — screenshot-1280.png (1280px, full page)

GATE: FAIL — 1 failure(s)
```
