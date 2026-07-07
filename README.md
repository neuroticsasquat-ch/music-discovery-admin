# music-discovery-admin

Internal admin console for [music-discovery-engine](../music-discovery-engine) — a
React/Vite SPA over its bearer-token API, scoped to what the backend currently exposes:
auth, account management, connected-source status/sync, taste-profile curation,
per-user pipeline triggers (MBID resolution, recommendation generation/query), and
feedback. This is **not** the customer-facing Web Knowledge Graph Explorer (a separate,
future project) — it's an operator tool for poking at the API without hand-writing curl
calls.

## Known gap

`GET /auth/lastfm` and `GET /auth/discogs` (the OAuth "connect" redirects) require the
bearer token as an `Authorization` header, which a browser's top-level navigation can't
send. "Connect Last.fm/Discogs" is intentionally not implemented here — see the note on
the Sources page. Status, sync, and disconnect all work.

## Development

Runs alongside `music-discovery-engine` via the shared external `proxy` Docker network
(Traefik-routed). Start the backend first (`task up` in that repo), then:

```
docker compose up --build
```

App is served at `https://music-discovery-admin.localhost`.

Without Docker: `cp .env.example .env`, `npm install`, `npm run dev`.

## Commands

```
npm run dev      # Vite dev server
npm run build    # tsc -b + production bundle
npm run test     # Vitest
npm run lint     # oxlint
```

## Registering a test account

Registration is invite-gated. Mint an invite from the backend repo:

```
docker compose exec app python -m app.accounts invite --email you@example.com
```

Then register through this app's Register page using that invite code.
