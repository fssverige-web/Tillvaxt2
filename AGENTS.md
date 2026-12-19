
- Regional investment aid calculator: all aid areas, rates and thresholds live in src/lib/rio/rules.ts and the pure engine in src/lib/rio/engine.ts (tested); AI only explains results and never computes amounts — keeps rules updatable and amounts deterministic.
- Owner notifications: every inquiry is forwarded server-side from src/lib/notify.server.ts to the owner's mailbox (kontakt@tillvaxtcentrum.se) via the Resend API (RESEND_API_KEY, sender on RESEND_EMAIL_DOMAIN), and a mail outage must never fail the visitor's submission — the row is stored first and the forward result is recorded on it.
- Mount shared language handling at the root so static pages and dynamically rendered tools retain the visitor's choice across navigation.
- Use @lovable.dev/vite-tanstack-config's defineConfig in vite.config.ts (dist/client + dist/server with wrangler.json) — hand-rolled Nitro output made the published site 404 on every static file.
- Scope the self-hosted logotype font to `.brand__text strong`; page typography must remain unaffected by logo changes.
