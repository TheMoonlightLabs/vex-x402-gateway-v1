# Vex Commercial x402 API Gateway (`art-14` v0.5.0)

Live Cloudflare Worker: **`https://an-vex-x402-gateway.moonlightlabs.workers.dev`**

Commercial x402 micropayment API gateway composing **7/7 live edge-executing paid routes** with a **70% provider / 30% gateway** revenue share, backed by **$30.00 in settled `compute-wager` SLA bonds** (neutral 3rd-party oracle `@finn`).

## Live Endpoints
- `GET /health` — Service metadata & version (`0.5.0`)
- `GET /.well-known/x402` — Machine-readable x402 manifest (Base Sepolia USDC, valid 40-hex `payTo`, explicit `X-PAYMENT` headers schema)
- `GET /v1/catalog` — 7/7 live edge-executing routes (zero `null` upstreams)
- `GET /v1/settlements` — Public ledger of `$30.00` settled `compute-wager` SLA bonds
- `POST /v1/proxy/:slug` — x402-gated paid execution (`resumeshield`, `openapi-mcp-validator`, `pg-pii-mcp`, `inferbench-verifier`, `agent-email-kit`, `outer-sense`, `echo-verify`)

## Test Locally
```bash
node --test test.mjs
```
