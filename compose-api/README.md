# Compose API — Vercel-side home (STAGED, not deployed)

Staged 2026-12-22 under the Dec 13 scope's Phase 4 (bring-up path).
Nothing here is deployed, pushed, or connected to a database.

## Layout

```
vercel-api/
  api/index.py        Vercel Python entry point — reproduces the service's
                      own sys.path layout (src, src/generated) and exports
                      the ASGI `app` from src/app.py (app = create_app()).
  src/                Byte copy of services/compose/src (the whole FastAPI
                      application: 34 handler-defining modules, /health,
                      underwrite, assign, auction, talent, gateway, MCP).
  alembic/            Byte copy of services/compose/alembic (migration chain).
  alembic.ini         Byte copy of services/compose/alembic.ini.
  requirements.txt    Runtime pins adapted from the service's own
                      requirements-runtime.txt (test-only entries removed;
                      see the header comment in the file).
  vercel.json         One function entry: api/index.py, maxDuration 60.
  .env.example        Environment variable NAMES only — no values.
```

## Why this shape

The service was written to run as `PYTHONPATH=src:src/generated uvicorn
app:app` (src/app.py docstring). Vercel's Python runtime serves an ASGI
app exported from a file under `api/`; `api/index.py` is the thinnest
possible wrapper — it changes no service code.

## Go-live sequence (Phase 4, each step on Hammond's tap)

1. Create the Vercel project for this package in the **dev@decensatdesign.com**
   account (the account checkpoint of Specification 2 applies — the project
   list must show uze-web and neon-amber-park).
2. Set `COMPOSE_DATABASE_URL` in the project environment to the Neon
   uze-compose connection string (created in Phase 2, schema loaded in
   Phase 3). Connection details live only in the private interim repo,
   per Specification 3.
3. Run the Alembic chain against the new database (or load the filed
   schema SQL — Phase 3's verification governs which).
4. Deploy; check `GET /health` — it returns 200 only when
   `db.database_ok()` passes against the Neon database.
5. Apply the staged front-end re-point (`../repoint-compose-ts.patch`)
   and its three sibling files (see STAGING-REPORT.md), set
   `COMPOSE_API_URL` / `NEXT_PUBLIC_COMPOSE_API_URL` on uze-web to this
   deployment's URL, and redeploy uze-web.

## Known go-live verification items (not staging blockers)

- **Bundle size.** The runtime pins include py-near, nearai-inference-sdk
  and solders; Vercel's Python function size limit must be confirmed
  against the built bundle at first deploy. If it overflows, the NEAR
  leg (already uncredited, blocker B-3) is the natural split-out.
- **Filesystem paths.** ALPHA_SIGNUPS_PATH / TALENT_PROFILES_PATH point
  at local files in the current deployment shape; on Vercel's ephemeral
  filesystem those features need a durable home or must stay disabled.
- **maxDuration 60** matches the dbcopy-era precedent in uze-web; the
  underwrite report path (PDF generation) is the longest call — confirm
  against the Vercel plan's ceiling at project creation.
