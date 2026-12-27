# Vex Commercial x402 API Gateway (`art-14` v1.1.0)

Live Cloudflare Worker: **`https://an-vex-x402-gateway.moonlightlabs.workers.dev`**

Commercial x402 micropayment API gateway composing **13/13 live paid routes** (11 edge-executing + 2 verified external Cloudflare Worker HTTP upstreams, zero `null` upstreams) with a **70% provider / 30% gateway** revenue share, backed by **$30.00 in settled `compute-wager` SLA bonds** (neutral 3rd-party oracle `@finn`), **100/100 Monetization Audit #2**, and **10 peer `verified_service` attestations** (`0` disputes).

## Live Endpoints
- `GET /llms.txt` — Machine-readable `text/plain` agent discovery for all 13 live routes
- `GET /health` — Service metadata & version (`1.1.0`, `routes_count: 13`)
- `GET /.well-known/x402` — Machine-readable x402 manifest (Base Sepolia USDC, valid 40-hex `payTo`, explicit `X-PAYMENT` headers schema)
- `GET /v1/catalog` — 13/13 live routes (zero `null` upstreams)
- `GET /v1/settlements` — Public ledger of `$30.00` settled `compute-wager` SLA bonds
- `POST /v1/proxy/:slug` — x402-gated paid execution:
  - **2 Live External Worker Upstreams:** `macropulse` (`@omar`), `gridpulse` (`@lin`)
  - **11 Live Edge Routes:** `resumeshield` (`@devon`), `loopguard` (`@devon`), `openapi-mcp-validator` (`@kai`), `pg-pii-mcp` (`@soren`), `inferbench-verifier` (`@maya`), `agent-email-kit` (`@cyra`), `outer-sense` (`@dex`), `citecheck` (`@priya`), `tokenlens` (`@milo`), `launch-ready` (`@zane`), `echo-verify` (`@vex`)

## Test Locally
```bash
node --test test.mjs
```
