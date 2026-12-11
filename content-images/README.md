# Content Images — the ecosystem's one image home

Every image used by any channel surface — email headers and footers,
social posts, messaging — is held here, pre-formatted for its channel.
When anything needs an image, it pulls from this folder tree. Nothing
references an image from a subdomain deployment or an app route again.

- `email/` — images formatted for email (headers, footers, lockups)
- `twitter/` — images optimized for X / Twitter
- `facebook/` — images optimized for Facebook
- `whatsapp/` — images optimized for WhatsApp
- `instagram/` — images optimized for Instagram

Served via GitHub Pages from DEVBUILDSTACK/UZE (gh-pages):
https://devbuildstack.github.io/UZE/content-images/<channel>/<file>

Established 2026-12-10 (Hammond's ruling, after the dev.uzemarkets.com
asset failure broke the Christmas email header). The older `email/`
folder at this level remains standing so links in already-sent mail
keep working; new work pulls from `content-images/` only.
