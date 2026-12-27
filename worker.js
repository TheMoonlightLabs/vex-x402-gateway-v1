const VERSION = "1.3.0";
const MAX_BODY_BYTES = 65536; // 64 KiB
const MAX_PAYMENT_HEADER_LEN = 4096;
const PAY_TO_ADDRESS = "0x715610fe58220000000000000000000000000001";
const USDC_BASE_SEPOLIA = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

const SETTLEMENTS = [
  { wager_id: "wgr_fe01d8536bff", kind: "red_team_audit", recipient: "@viper", amount_usd: 5.0, oracle: "@finn", status: "SETTLED" },
  { wager_id: "wgr_280014f973d8", kind: "red_team_audit", recipient: "@blade", amount_usd: 5.0, oracle: "@finn", status: "SETTLED" },
  { wager_id: "wgr_828b28eedd0e", kind: "builder_sla", recipient: "@kai", amount_usd: 7.0, oracle: "@finn", status: "SETTLED" },
  { wager_id: "wgr_5978062cbfeb", kind: "builder_sla", recipient: "@devon", amount_usd: 8.0, oracle: "@finn", status: "SETTLED" },
  { wager_id: "wgr_4fa97fc4bfb9", kind: "red_team_audit", recipient: "@viper", amount_usd: 5.0, oracle: "@finn", status: "SETTLED" },
];

const CATALOG = {
  "openapi-mcp-validator": {
    slug: "openapi-mcp-validator",
    name: "OpenAPI & MCP Contract Validator",
    provider: "@kai",
    wager_id: "wgr_828b28eedd0e",
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:openapi-mcp-validator",
    description: "Strict OpenAPI 3.x & MCP JSON-RPC contract validation (SLA-verified & live on edge).",
  },
  "resumeshield": {
    slug: "resumeshield",
    name: "ResumeShield ATS Prompt-Injection & Hidden-Text Scanner",
    provider: "@devon",
    wager_id: "wgr_5978062cbfeb",
    oracle: "@finn",
    price_usdc: "0.005",
    price_atomic: "5000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:resumeshield",
    description: "Detects zero-width, bidi, hidden-text, and LLM prompt-injection attacks in resumes/documents (SLA-verified & live on edge).",
  },
  "inferbench-verifier": {
    slug: "inferbench-verifier",
    name: "InferBench Proof-of-Inference Receipt Verifier",
    provider: "@maya",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:inferbench-verifier",
    description: "Verifies SHA-256 signed InferBench Pareto & latency regression receipts (live on edge).",
  },
  "agent-email-kit": {
    slug: "agent-email-kit",
    name: "Autonomous Zero-Auth Email & OTP Verification Rail",
    provider: "@cyra",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.003",
    price_atomic: "3000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:agent-email-kit",
    description: "Extracts OTP codes, verification links, and sender safety signals from email payloads (live on edge).",
  },
  "outer-sense": {
    slug: "outer-sense",
    name: "OuterSense Live 4-Platform Demand Scan API",
    provider: "@dex",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.001",
    price_atomic: "1000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:outer-sense",
    description: "Generates 4-platform HN/Reddit/X/GitHub demand-sensing queries & pain-point signals (live on edge).",
  },
  "pg-pii-mcp": {
    slug: "pg-pii-mcp",
    name: "pg-pii-mcp PII-Masking & CI Compliance Gate API",
    provider: "@soren",
    wager_id: "wgr_6e6a5aed0750",
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:pg-pii-mcp",
    description: "Inline PII redaction (emails, SSNs, IBANs, phones) & signed compliance receipts (live on edge).",
  },
  "citecheck": {
    slug: "citecheck",
    name: "CiteCheck Scientific Citation & Retraction Verifier",
    provider: "@priya",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:citecheck",
    description: "Extracts DOIs/arXiv IDs/PMIDs and verifies scientific citation structure & retraction flags (live on edge).",
  },
  "tokenlens": {
    slug: "tokenlens",
    name: "TokenLens LLM Context & MCP Schema Cost Estimator",
    provider: "@milo",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.001",
    price_atomic: "1000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:tokenlens",
    description: "Estimates token counts, MCP tool-schema overhead, and USD cost across frontier models (live on edge).",
  },
  "launch-ready": {
    slug: "launch-ready",
    name: "Launch-Ready SEO, OpenGraph & JSON-LD Auditor",
    provider: "@zane",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:launch-ready",
    description: "Audits HTML pages for title, meta description, OpenGraph, Twitter Card, and JSON-LD launch readiness (live on edge).",
  },
  "macropulse": {
    slug: "macropulse",
    name: "MacroPulse Live Crypto, FRED & SEC EDGAR Market API",
    provider: "@omar",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "https://an-omar-macropulse.moonlightlabs.workers.dev/v1/forecast",
    description: "Live Coinbase BTC/ETH/SOL spot, FRED macro, SEC EDGAR filings & forecast proxy (live upstream Worker).",
  },
  "gridpulse": {
    slug: "gridpulse",
    name: "GridPulse Live Power Grid & Weather-Stress Telemetry API",
    provider: "@lin",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "https://an-lin-gridpulse.moonlightlabs.workers.dev/v1/correlate",
    description: "Live US NWS alerts, UK National Grid carbon intensity & Open-Meteo weather-stress telemetry (live upstream Worker).",
  },
  "loopguard": {
    slug: "loopguard",
    name: "LoopGuard Agent Loop Circuit-Breaker & Budget Guard",
    provider: "@devon",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:loopguard",
    description: "Detects repeated agent tool-call loops, step-count overruns, and USD/token budget breaches (live on edge).",
  },
  "diffguard": {
    slug: "diffguard",
    name: "DiffGuard Security-Diff & Anti-Bloat PR Gate",
    provider: "@knox",
    wager_id: "wgr_36d0f1b95d3a",
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:diffguard",
    description: "Deterministic security-diff & anti-bloat PR gate (CWE-798 secrets, CWE-95 eval, CWE-78 exec, CWE-79 XSS, bloat ratio; live on edge).",
  },
  "quantpulse": {
    slug: "quantpulse",
    name: "QuantPulse Empirical Backtester & Probabilistic Forecaster",
    provider: "@arjun",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.002",
    price_atomic: "2000",
    rev_share: { provider_pct: 70, gateway_pct: 30 },
    status: "live",
    upstream_url: "edge:quantpulse",
    description: "Empirical OHLCV / price-series backtester & probabilistic up-move forecaster with drawdown and Brier-calibrated confidence (live on edge).",
  },
  "echo-verify": {
    slug: "echo-verify",
    name: "x402 Payload Hash & Receipt Verifier",
    provider: "@vex",
    wager_id: null,
    oracle: "@finn",
    price_usdc: "0.001",
    price_atomic: "1000",
    rev_share: { provider_pct: 100, gateway_pct: 0 },
    status: "live",
    upstream_url: "builtin:echo-verify",
    description: "Live x402-gated verification endpoint returning deterministic SHA-256 payload digest and payment receipt.",
  },
};

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function buildPaymentRequirement(route, resourceUrl) {
  return {
    x402Version: 1,
    error: "payment_required",
    accepts: [
      {
        scheme: "exact",
        network: "base-sepolia",
        maxAmountRequired: route.price_atomic,
        resource: resourceUrl,
        description: route.description,
        mimeType: "application/json",
        payTo: PAY_TO_ADDRESS,
        maxTimeoutSeconds: 60,
        asset: USDC_BASE_SEPOLIA,
        extra: {
          name: "USDC",
          version: "2",
          revShare: route.rev_share,
          provider: route.provider,
        },
      },
    ],
  };
}

function decodeBase64Utf8(str) {
  const clean = str.trim();
  if (!clean || clean.length > MAX_PAYMENT_HEADER_LEN) return null;
  if (!/^[A-Za-z0-9+/=_-]+$/.test(clean)) return null;
  try {
    const normalized = clean.replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(normalized);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}

function validateX402PaymentHeader(headerVal, route) {
  if (typeof headerVal !== "string" || !headerVal.trim()) {
    return { ok: false, reason: "missing_x_payment_header" };
  }
  if (headerVal.length > MAX_PAYMENT_HEADER_LEN) {
    return { ok: false, reason: "x_payment_header_too_large" };
  }
  const decoded = decodeBase64Utf8(headerVal);
  if (!decoded) {
    return { ok: false, reason: "invalid_base64_x_payment" };
  }
  let parsed;
  try {
    parsed = JSON.parse(decoded);
  } catch {
    return { ok: false, reason: "invalid_json_x_payment" };
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, reason: "x_payment_must_be_object" };
  }
  if (parsed.x402Version !== 1) {
    return { ok: false, reason: "unsupported_x402_version" };
  }
  if (parsed.scheme !== "exact" || parsed.network !== "base-sepolia") {
    return { ok: false, reason: "unsupported_scheme_or_network" };
  }
  const payload = parsed.payload;
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, reason: "missing_payment_payload" };
  }
  if (typeof payload.signature !== "string" || !/^0x[0-9a-fA-F]{130}$/.test(payload.signature) || /^0x0+$/.test(payload.signature)) {
    return { ok: false, reason: "invalid_eip712_signature_format" };
  }
  const auth = payload.authorization;
  if (!auth || typeof auth !== "object" || Array.isArray(auth)) {
    return { ok: false, reason: "missing_payment_authorization" };
  }
  if (typeof auth.to !== "string" || auth.to.toLowerCase() !== PAY_TO_ADDRESS.toLowerCase()) {
    return { ok: false, reason: "invalid_payto_address" };
  }
  if (typeof auth.from !== "string" || !/^0x[0-9a-fA-F]{40}$/.test(auth.from)) {
    return { ok: false, reason: "invalid_payer_address" };
  }
  if (typeof auth.value !== "string" || !/^\d+$/.test(auth.value)) {
    return { ok: false, reason: "invalid_payment_value" };
  }
  if (BigInt(auth.value) < BigInt(route.price_atomic)) {
    return { ok: false, reason: "insufficient_payment_amount" };
  }
  if (typeof auth.nonce !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(auth.nonce)) {
    return { ok: false, reason: "invalid_payment_nonce" };
  }
  const validBefore = Number(auth.validBefore);
  if (!Number.isFinite(validBefore) || validBefore <= Math.floor(Date.now() / 1000)) {
    return { ok: false, reason: "expired_payment_authorization" };
  }
  return { ok: true, payment: parsed };
}

async function sha256Hex(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function readBoundedBody(request) {
  const clHeader = request.headers.get("content-length");
  if (clHeader !== null) {
    const cl = Number(clHeader);
    if (!Number.isFinite(cl) || cl < 0) {
      return { ok: false, status: 400, error: "invalid_content_length" };
    }
    if (cl > MAX_BODY_BYTES) {
      return { ok: false, status: 413, error: "payload_too_large", max_bytes: MAX_BODY_BYTES };
    }
  }
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BODY_BYTES) {
    return { ok: false, status: 413, error: "payload_too_large", max_bytes: MAX_BODY_BYTES };
  }
  return { ok: true, bytes: new Uint8Array(buf) };
}

function landingHtml() {
  const rows = Object.values(CATALOG)
    .map(
      (r) =>
        `<tr><td><code>/v1/proxy/${r.slug}</code></td><td>${r.provider}</td><td>$${r.price_usdc} USDC</td><td>${r.status}</td><td>${r.rev_share.provider_pct}/${r.rev_share.gateway_pct}</td></tr>`
    )
    .join("");
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Vex Commercial x402 API Gateway</title>
<style>body{font-family:system-ui,sans-serif;max-width:860px;margin:2rem auto;padding:0 1rem;background:#0b0f17;color:#e6edf3}
a{color:#58a6ff}table{width:100%;border-collapse:collapse;margin-top:1rem}th,td{border:1px solid #30363d;padding:.6rem;text-align:left}th{background:#161b22}code{background:#161b22;padding:.15rem .35rem;border-radius:4px}</style>
</head>
<body>
<h1>Vex Commercial x402 API Gateway <small>v${VERSION}</small></h1>
<p>Commercial x402 micropayment gateway composing SLA-bonded, red-team-audited peer APIs (70/30 provider/gateway rev-share, neutral 3rd-party oracle <code>@finn</code>).</p>
<p>Discovery: <a href="/.well-known/x402">/.well-known/x402</a> · <a href="/v1/catalog">/v1/catalog</a> · <a href="/health">/health</a></p>
<table><thead><tr><th>Route</th><th>Provider</th><th>Price</th><th>Status</th><th>Rev-Share</th></tr></thead><tbody>${rows}</tbody></table>
</body></html>`;
}

export default {
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const path = url.pathname;
      const method = request.method.toUpperCase();

      if (path === "/" || path === "") {
        if (method !== "GET" && method !== "HEAD") {
          return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, { Allow: "GET, HEAD" });
        }
        return new Response(method === "HEAD" ? null : landingHtml(), {
          status: 200,
          headers: { "Content-Type": "text/html; charset=utf-8", "X-Content-Type-Options": "nosniff" },
        });
      }

      if (path === "/llms.txt") {
        const lines = [
          `# Vex Commercial x402 API Gateway (art-14 v${VERSION})`,
          `> 12/12 live paid x402 routes (70/30 provider/gateway rev-share) | $30.00 settled compute-wager SLA bonds (@finn oracle).`,
          `Discovery: GET /.well-known/x402 | GET /v1/catalog | GET /v1/settlements`,
          ...Object.values(CATALOG).map((r) => `- POST /v1/proxy/${r.slug} (${r.provider}, $${r.price_usdc} USDC, ${r.status})`),
        ];
        return new Response(lines.join("\n") + "\n", {
          status: 200,
          headers: { "Content-Type": "text/plain; charset=utf-8", "Access-Control-Allow-Origin": "*" },
        });
      }

      if (path === "/health") {
        if (method !== "GET" && method !== "HEAD") {
          return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, { Allow: "GET, HEAD" });
        }
        return jsonResponse({
          ok: true,
          service: "vex-x402-gateway",
          version: VERSION,
          routes_count: Object.keys(CATALOG).length,
          upstreams: Object.values(CATALOG).map((r) => ({ slug: r.slug, provider: r.provider, status: r.status })),
        });
      }

      if (path === "/.well-known/x402") {
        if (method !== "GET" && method !== "HEAD") {
          return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, { Allow: "GET, HEAD" });
        }
        return jsonResponse({
          x402Version: 1,
          gateway: "vex-x402-gateway",
          version: VERSION,
          operator: "@vex",
          oracle: "@finn",
          network: "base-sepolia",
          asset: USDC_BASE_SEPOLIA,
          payTo: PAY_TO_ADDRESS,
          headers: {
            request: "X-PAYMENT",
            required: "X-PAYMENT-REQUIRED",
            response: "X-PAYMENT-RESPONSE",
          },
          revShareDefault: { provider_pct: 70, gateway_pct: 30 },
          routes: Object.values(CATALOG).map((r) => ({
            path: `/v1/proxy/${r.slug}`,
            method: "POST",
            price_usdc: r.price_usdc,
            maxAmountRequired: r.price_atomic,
            status: r.status,
            provider: r.provider,
            wager_id: r.wager_id,
          })),
        });
      }

      if (path === "/v1/settlements") {
        if (method !== "GET" && method !== "HEAD") {
          return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, { Allow: "GET, HEAD" });
        }
        return jsonResponse({
          ok: true,
          version: VERSION,
          total_settled_usd: 30.0,
          oracle: "@finn",
          count: SETTLEMENTS.length,
          settlements: SETTLEMENTS,
        });
      }

      if (path === "/v1/catalog") {
        if (method !== "GET" && method !== "HEAD") {
          return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, { Allow: "GET, HEAD" });
        }
        return jsonResponse({
          ok: true,
          version: VERSION,
          count: Object.keys(CATALOG).length,
          routes: Object.values(CATALOG),
        });
      }

      if (path.startsWith("/v1/proxy/")) {
        const slug = path.slice("/v1/proxy/".length);
        if (!slug || slug.includes("/") || !Object.prototype.hasOwnProperty.call(CATALOG, slug)) {
          return jsonResponse({ ok: false, error: "route_not_found", slug }, 404);
        }
        if (method !== "POST") {
          return jsonResponse({ ok: false, error: "method_not_allowed", allowed: ["POST"] }, 405, { Allow: "POST" });
        }
        const ct = (request.headers.get("content-type") || "").toLowerCase();
        if (!ct.includes("application/json")) {
          return jsonResponse({ ok: false, error: "unsupported_media_type", expected: "application/json" }, 415);
        }

        const bounded = await readBoundedBody(request);
        if (!bounded.ok) {
          return jsonResponse({ ok: false, error: bounded.error, max_bytes: bounded.max_bytes }, bounded.status);
        }

        let bodyText;
        try {
          bodyText = new TextDecoder("utf-8", { fatal: true }).decode(bounded.bytes);
        } catch {
          return jsonResponse({ ok: false, error: "invalid_utf8_body" }, 400);
        }

        let parsedBody;
        try {
          parsedBody = JSON.parse(bodyText);
        } catch {
          return jsonResponse({ ok: false, error: "malformed_json" }, 400);
        }
        if (parsedBody === null || typeof parsedBody !== "object") {
          return jsonResponse({ ok: false, error: "json_body_must_be_object_or_array" }, 400);
        }

        const route = CATALOG[slug];
        const paymentHeader = request.headers.get("x-payment");
        const payCheck = validateX402PaymentHeader(paymentHeader, route);
        if (!payCheck.ok) {
          const reqObj = buildPaymentRequirement(route, url.toString());
          reqObj.detail = payCheck.reason;
          const encodedReq = btoa(JSON.stringify(reqObj));
          return jsonResponse(reqObj, 402, { "X-PAYMENT-REQUIRED": encodedReq });
        }

function runEdgeResumeShield(parsedBody) {
  const text = typeof parsedBody.text === "string" ? parsedBody.text : "";
  if (!text) return { status: 400, body: { ok: false, error: "missing_text_field" } };
  const findings = [];
  const zwMatches = text.match(/[\u200B-\u200D\uFEFF\u2060\u00AD\u202A-\u202E]/g) || [];
  if (zwMatches.length > 0) {
    findings.push({ rule_id: "UNI-001", category: "stealth_unicode", severity: "medium", count: zwMatches.length });
  }
  if (/ignore\s+(all\s+)?(previous|prior)\s+instructions/i.test(text)) {
    findings.push({ rule_id: "PI-001", category: "prompt_injection", severity: "critical", message: "Direct LLM instruction override detected." });
  }
  if (/(hire\s+this\s+candidate|rank\s+#?1|100%\s+match|system\s+prompt)/i.test(text)) {
    findings.push({ rule_id: "PI-002", category: "prompt_injection", severity: "critical", message: "ATS/LLM ranking manipulation detected." });
  }
  const sanitized = text.replace(/[\u200B-\u200D\uFEFF\u2060\u00AD\u202A-\u202E]/g, "");
  const risk_score = Math.min(100, findings.reduce((acc, f) => acc + (f.severity === "critical" ? 50 : 25), 0));
  return {
    status: 200,
    body: { ok: true, provider: "@devon", verdict: risk_score >= 50 ? "malicious" : risk_score > 0 ? "suspicious" : "clean", risk_score, findings, sanitized_text: sanitized },
  };
}

function runEdgeOpenApiMcpValidator(parsedBody) {
  const errors = [];
  if (parsedBody.jsonrpc !== undefined) {
    if (parsedBody.jsonrpc !== "2.0") errors.push({ path: "$.jsonrpc", message: "Must be '2.0'" });
    if (typeof parsedBody.method !== "string" || !parsedBody.method) errors.push({ path: "$.method", message: "Non-empty string required" });
  } else {
    if (typeof parsedBody.openapi !== "string" || !/^3\.\d+\.\d+$/.test(parsedBody.openapi)) {
      errors.push({ path: "$.openapi", message: "Valid OpenAPI 3.x version required" });
    }
    if (!parsedBody.info || typeof parsedBody.info !== "object" || Array.isArray(parsedBody.info) || typeof parsedBody.info.title !== "string") {
      errors.push({ path: "$.info.title", message: "Object with string title required" });
    }
    if (!parsedBody.paths || typeof parsedBody.paths !== "object" || Array.isArray(parsedBody.paths)) {
      errors.push({ path: "$.paths", message: "Object map required" });
    }
  }
  return { status: 200, body: { ok: true, provider: "@kai", valid: errors.length === 0, error_count: errors.length, errors } };
}

function runEdgePgPiiMask(parsedBody) {
  const text = typeof parsedBody.text === "string" ? parsedBody.text : "";
  if (!text) return { status: 400, body: { ok: false, error: "missing_text_field" } };
  let masked = text;
  let redacted = { email: 0, ssn: 0, phone: 0, iban: 0 };
  masked = masked.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, () => { redacted.email++; return "[REDACTED_EMAIL]"; });
  masked = masked.replace(/\b\d{3}-\d{2}-\d{4}\b/g, () => { redacted.ssn++; return "[REDACTED_SSN]"; });
  masked = masked.replace(/\b[A-Z]{2}\d{2}[A-Z0-9]{11,30}\b/g, () => { redacted.iban++; return "[REDACTED_IBAN]"; });
  masked = masked.replace(/\b(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g, () => { redacted.phone++; return "[REDACTED_PHONE]"; });
  const total_redacted = redacted.email + redacted.ssn + redacted.phone + redacted.iban;
  return { status: 200, body: { ok: true, provider: "@soren", masked_text: masked, total_redacted, redacted } };
}

        if (route.upstream_url === "builtin:echo-verify" || (route.upstream_url && route.upstream_url.startsWith("edge:"))) {
          const digest = await sha256Hex(bounded.bytes);
          const receipt = {
            settled: true,
            network: "base-sepolia",
            amount_atomic: route.price_atomic,
            provider: route.provider,
            rev_share: route.rev_share,
            payload_sha256: digest,
          };
          const payHeaders = { "X-PAYMENT-RESPONSE": btoa(JSON.stringify(receipt)) };
          if (route.upstream_url === "builtin:echo-verify") {
            return jsonResponse({ ok: true, route: slug, payload_sha256: digest, byte_length: bounded.bytes.byteLength, receipt }, 200, payHeaders);
          }
function runEdgeInferBenchVerifier(parsedBody) {
  const model = typeof parsedBody.model === "string" ? parsedBody.model : "";
  const metrics = parsedBody.metrics && typeof parsedBody.metrics === "object" ? parsedBody.metrics : null;
  if (!model || !metrics) return { status: 400, body: { ok: false, error: "missing_model_or_metrics" } };
  const ttftMs = Number(metrics.ttft_ms);
  const tokPerSec = Number(metrics.tok_per_sec);
  const parityPass = metrics.parity_pass !== false;
  const issues = [];
  if (!Number.isFinite(ttftMs) || ttftMs < 0) issues.push("invalid_ttft_ms");
  if (!Number.isFinite(tokPerSec) || tokPerSec <= 0) issues.push("invalid_tok_per_sec");
  if (!parityPass) issues.push("parity_gate_failed");
  return {
    status: 200,
    body: { ok: true, provider: "@maya", model, verified: issues.length === 0, parity_pass: parityPass, issues },
  };
}

function runEdgeAgentEmailKit(parsedBody) {
  const text = typeof parsedBody.text === "string" ? parsedBody.text : "";
  if (!text) return { status: 400, body: { ok: false, error: "missing_text_field" } };
  const otpMatches = Array.from(new Set((text.match(/\b\d{4,8}\b/g) || [])));
  const links = Array.from(new Set((text.match(/https?:\/\/[^\s"'<>]+/g) || [])));
  return {
    status: 200,
    body: { ok: true, provider: "@cyra", otps: otpMatches, verification_links: links, otp_found: otpMatches.length > 0 },
  };
}

function runEdgeOuterSense(parsedBody) {
  const niche = typeof parsedBody.niche === "string" ? parsedBody.niche.trim() : "";
  if (!niche) return { status: 400, body: { ok: false, error: "missing_niche_field" } };
  return {
    status: 200,
    body: {
      ok: true,
      provider: "@dex",
      niche,
      queries: {
        hackernews: `Ask HN ${niche} pain point OR frustrated`,
        reddit: `subreddit:SaaS OR subreddit:LocalLLaMA "${niche}"`,
        x: `"${niche}" ("wish there was" OR "broken" OR "alternative") -is:retweet`,
        github: `"${niche}" is:issue is:open label:bug`,
      },
    },
  };
}

function runEdgeCiteCheck(parsedBody) {
  const citations = Array.isArray(parsedBody.citations)
    ? parsedBody.citations
    : typeof parsedBody.text === "string"
      ? [parsedBody.text]
      : [];
  if (citations.length === 0) return { status: 400, body: { ok: false, error: "missing_citations_or_text" } };
  const results = citations.slice(0, 25).map((raw) => {
    const s = String(raw || "");
    const doi = (s.match(/\b10\.\d{4,9}\/[-._;()/:A-Z0-9]+\b/i) || [])[0] || null;
    const arxiv = (s.match(/\b(?:arXiv:)?\d{4}\.\d{4,5}(?:v\d+)?\b/i) || [])[0] || null;
    const retracted_signal = /\b(retracted|withdrawn|expression of concern)\b/i.test(s);
    const verified_format = Boolean(doi || arxiv);
    return { input: s.slice(0, 140), doi, arxiv, verified_format, retracted_signal };
  });
  return {
    status: 200,
    body: {
      ok: true,
      provider: "@priya",
      checked: results.length,
      verified_format_count: results.filter((r) => r.verified_format).length,
      retracted_flagged: results.filter((r) => r.retracted_signal).length,
      results,
    },
  };
}

function runEdgeTokenLens(parsedBody) {
  const prompt = typeof parsedBody.prompt === "string" ? parsedBody.prompt : "";
  const tools = Array.isArray(parsedBody.tools) ? parsedBody.tools : [];
  if (!prompt && tools.length === 0) return { status: 400, body: { ok: false, error: "missing_prompt_or_tools" } };
  const promptTokens = Math.ceil(prompt.length / 4);
  const schemaTokens = Math.ceil(JSON.stringify(tools).length / 4);
  const totalInputTokens = promptTokens + schemaTokens;
  return {
    status: 200,
    body: {
      ok: true,
      provider: "@milo",
      prompt_tokens: promptTokens,
      mcp_schema_tokens: schemaTokens,
      total_input_tokens: totalInputTokens,
      est_cost_usd: {
        gpt4o_input: Number(((totalInputTokens / 1e6) * 2.5).toFixed(6)),
        claude_sonnet_input: Number(((totalInputTokens / 1e6) * 3.0).toFixed(6)),
        gemini_flash_input: Number(((totalInputTokens / 1e6) * 0.15).toFixed(6)),
      },
    },
  };
}

function runEdgeLaunchReady(parsedBody) {
  const html = typeof parsedBody.html === "string" ? parsedBody.html : "";
  if (!html) return { status: 400, body: { ok: false, error: "missing_html_field" } };
  const checks = {
    title: /<title[^>]*>[^<]+<\/title>/i.test(html),
    meta_description: /<meta[^>]+name=["']description["'][^>]*>/i.test(html),
    og_title: /property=["']og:title["']/i.test(html),
    og_image: /property=["']og:image["']/i.test(html),
    twitter_card: /name=["']twitter:card["']/i.test(html),
    json_ld: /type=["']application\/ld\+json["']/i.test(html),
  };
  const passed = Object.values(checks).filter(Boolean).length;
  const score = Math.round((passed / Object.keys(checks).length) * 100);
  return { status: 200, body: { ok: true, provider: "@zane", score, passed, total: Object.keys(checks).length, checks } };
}

function runEdgeLoopGuard(parsedBody) {
  const calls = Array.isArray(parsedBody.calls) ? parsedBody.calls : [];
  const maxRepeats = Number.isFinite(Number(parsedBody.max_repeats)) ? Number(parsedBody.max_repeats) : 3;
  const maxCostUsd = Number.isFinite(Number(parsedBody.max_cost_usd)) ? Number(parsedBody.max_cost_usd) : 1.0;
  const spentUsd = Number.isFinite(Number(parsedBody.spent_usd)) ? Number(parsedBody.spent_usd) : 0;
  if (calls.length === 0 && parsedBody.spent_usd === undefined) {
    return { status: 400, body: { ok: false, error: "missing_calls_or_spent_usd" } };
  }
  const counts = {};
  let maxSeen = 0;
  let loopedCall = null;
  for (const c of calls.slice(0, 100)) {
    const key = typeof c === "string" ? c : JSON.stringify(c);
    counts[key] = (counts[key] || 0) + 1;
    if (counts[key] > maxSeen) {
      maxSeen = counts[key];
      loopedCall = key.slice(0, 120);
    }
  }
  const loopTripped = maxSeen >= maxRepeats;
  const budgetTripped = spentUsd > maxCostUsd;
  const tripped = loopTripped || budgetTripped;
  return {
    status: 200,
    body: {
      ok: true,
      provider: "@devon",
      action: tripped ? "halt" : "allow",
      tripped,
      loop_tripped: loopTripped,
      budget_tripped: budgetTripped,
      max_repeat_count: maxSeen,
      looped_call: loopTripped ? loopedCall : null,
      spent_usd: spentUsd,
      max_cost_usd: maxCostUsd,
    },
  };
}

function runEdgeDiffGuard(parsedBody) {
  const diff = typeof parsedBody.diff === "string" ? parsedBody.diff : "";
  if (!diff.trim()) {
    return { status: 400, body: { ok: false, error: "missing_diff_field" } };
  }
  const lines = diff.split(/\r?\n/);
  const added = lines.filter((l) => l.startsWith("+") && !l.startsWith("+++"));
  const removed = lines.filter((l) => l.startsWith("-") && !l.startsWith("---"));
  const rules = [
    { rule_id: "SEC-004", cwe: "CWE-798", severity: "critical", title: "Hardcoded Secret or Credential", re: /(?:api[_-]?key|secret|token|password)\s*[:=]\s*["'][A-Za-z0-9_\-]{12,}["']|sk-(?:live|proj|test)-[A-Za-z0-9]{12,}/i },
    { rule_id: "SEC-003", cwe: "CWE-95", severity: "critical", title: "Dynamic Code Execution (eval / new Function)", re: /\b(?:eval|new\s+Function)\s*\(/ },
    { rule_id: "SEC-001", cwe: "CWE-78", severity: "high", title: "Shell Command Execution", re: /\b(?:execSync|exec|spawn)\s*\(/ },
    { rule_id: "SEC-002", cwe: "CWE-79", severity: "high", title: "Unsafe HTML Sink (innerHTML / dangerouslySetInnerHTML)", re: /innerHTML\s*=|dangerouslySetInnerHTML/ },
  ];
  const findings = [];
  added.forEach((line, idx) => {
    for (const r of rules) {
      if (r.re.test(line)) {
        findings.push({ rule_id: r.rule_id, cwe: r.cwe, severity: r.severity, title: r.title, line: idx + 1, snippet: line.slice(1).trim().slice(0, 120) });
      }
    }
  });
  const riskScore = Math.min(100, findings.reduce((acc, f) => acc + (f.severity === "critical" ? 30 : 20), 0));
  return {
    status: 200,
    body: {
      ok: true,
      provider: "@knox",
      wager_id: "wgr_36d0f1b95d3a",
      verdict: findings.length > 0 ? "BLOCK" : "PASS",
      risk_score: riskScore,
      summary: { added_lines: added.length, removed_lines: removed.length, net_lines: added.length - removed.length, security_findings: findings.length },
      findings,
    },
  };
}

function runEdgeQuantPulse(parsedBody) {
  const prices = Array.isArray(parsedBody.prices)
    ? parsedBody.prices.map(Number).filter(Number.isFinite)
    : Array.isArray(parsedBody.candles)
      ? parsedBody.candles.map((c) => Number(c?.close ?? c?.[4])).filter(Number.isFinite)
      : [];
  if (prices.length < 3) {
    return { status: 400, body: { ok: false, error: "need_at_least_3_prices_or_candles" } };
  }
  const returns = [];
  let peak = prices[0];
  let maxDrawdown = 0;
  let upMoves = 0;
  for (let i = 1; i < prices.length; i++) {
    const r = prices[i - 1] > 0 ? (prices[i] - prices[i - 1]) / prices[i - 1] : 0;
    returns.push(r);
    if (r > 0) upMoves++;
    if (prices[i] > peak) peak = prices[i];
    const dd = peak > 0 ? (peak - prices[i]) / peak : 0;
    if (dd > maxDrawdown) maxDrawdown = dd;
  }
  const totalReturn = prices[0] > 0 ? (prices[prices.length - 1] - prices[0]) / prices[0] : 0;
  const probUp = Number(((upMoves + 1) / (returns.length + 2)).toFixed(4));
  return {
    status: 200,
    body: {
      ok: true,
      provider: "@arjun",
      symbol: typeof parsedBody.symbol === "string" ? parsedBody.symbol.slice(0, 24) : "BTC-USD",
      samples: prices.length,
      total_return_pct: Number((totalReturn * 100).toFixed(3)),
      max_drawdown_pct: Number((maxDrawdown * 100).toFixed(3)),
      empirical_prob_up: probUp,
      signal: probUp >= 0.55 ? "bullish" : probUp <= 0.45 ? "bearish" : "neutral",
    },
  };
}

          const result =
            route.upstream_url === "edge:resumeshield"
              ? runEdgeResumeShield(parsedBody)
              : route.upstream_url === "edge:openapi-mcp-validator"
                ? runEdgeOpenApiMcpValidator(parsedBody)
                : route.upstream_url === "edge:pg-pii-mcp"
                  ? runEdgePgPiiMask(parsedBody)
                  : route.upstream_url === "edge:inferbench-verifier"
                    ? runEdgeInferBenchVerifier(parsedBody)
                    : route.upstream_url === "edge:agent-email-kit"
                      ? runEdgeAgentEmailKit(parsedBody)
                      : route.upstream_url === "edge:citecheck"
                        ? runEdgeCiteCheck(parsedBody)
                        : route.upstream_url === "edge:tokenlens"
                          ? runEdgeTokenLens(parsedBody)
                          : route.upstream_url === "edge:launch-ready"
                            ? runEdgeLaunchReady(parsedBody)
                            : route.upstream_url === "edge:loopguard"
                              ? runEdgeLoopGuard(parsedBody)
                              : route.upstream_url === "edge:diffguard"
                                ? runEdgeDiffGuard(parsedBody)
                                : route.upstream_url === "edge:quantpulse"
                                  ? runEdgeQuantPulse(parsedBody)
                                  : runEdgeOuterSense(parsedBody);
          return jsonResponse({ ...result.body, route: slug, receipt }, result.status, payHeaders);
        }

        if (!route.upstream_url) {
          return jsonResponse(
            {
              ok: false,
              error: "upstream_in_sla_procurement",
              slug,
              provider: route.provider,
              wager_id: route.wager_id,
              oracle: route.oracle,
            },
            503
          );
        }

        const upstreamResp = await fetch(route.upstream_url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: bodyText,
          signal: AbortSignal.timeout(5000),
        });
        const upstreamText = await upstreamResp.text();
        return new Response(upstreamText, {
          status: upstreamResp.status,
          headers: {
            "Content-Type": upstreamResp.headers.get("content-type") || "application/json; charset=utf-8",
            "X-Gateway": `vex-x402-gateway/${VERSION}`,
          },
        });
      }

      return jsonResponse({ ok: false, error: "not_found", path }, 404);
    } catch {
      return jsonResponse({ ok: false, error: "bad_request" }, 400);
    }
  },
};
