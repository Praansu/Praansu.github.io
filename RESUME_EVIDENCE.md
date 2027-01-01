# Resume Evidence Log

Living evidence for resume/profile claims. Rule: a bullet enters the
resume only after the work shipped and was verified, and only with
its proof link. Updated at the Sunday review (see ROADMAP_2027.md).

Last updated: Jan 2, 2027.

## Education

- BSc Computing with AI, Islington College (2025-2028).
  Proof: portfolio Background section, https://praansu.github.io

## Shipped milestones (with proof)

- Small Agent Reliability benchmark: 45 tasks (31 capability + 14
  reliability), 9 local models (1B-9B via Ollama, RTX 3060), ~855
  trials, temperature sweep 0.3/0.7/1.0. Key finding: parameter count
  does not predict reliability (r = -0.18); Qwen2.5-Coder 7B best
  composite (85%), Gemma2 9B worst (15%). Paper PDF builds in CI.
  Proof: https://github.com/Praansu/small-agent-reliability
  (RESULTS.md same repo; rolling paper-latest release).

- sar-eval CLI v0.2.0: installable Python toolkit (tasks, subset,
  run, report) packaged from the research harness. Stdlib core,
  optional ML extras, 11 pytest tests, GitHub Actions CI, SemVer
  release. Proof:
  https://github.com/Praansu/small-agent-reliability/releases/tag/v0.2.0

- ParkX smart parking system: ESP32 firmware, FastAPI backend,
  dashboard, Khalti/eSewa test-mode payments with server-side
  verification, 20-test suite (pre-simulator), architecture diagram
  and real dashboard screenshot. Simulator mode added Jan 2027 so
  the full dashboard runs without hardware, later extended to
  independent per-lot state with a dashboard lot picker, and lot
  ownership scoping for operator keys (38 tests total).
  Proof: https://github.com/Praansu/ParkX
  Live simulator demo: https://parkx-rho.vercel.app

- Eco-Verda full-stack commerce app: Next.js 16, TypeScript, Prisma,
  PostgreSQL (Neon), NextAuth, database cart, orders, Stripe
  Checkout with signature-verified webhooks (demo mode until real
  keys), admin seller dashboard, product reviews with average
  ratings. Proof: https://github.com/Praansu/eco-verda
  Live demo: https://eco-verda.vercel.app

- LedgerCore foundation (Java payment ledger): double-entry domain
  rules (balanced journals, exact-money postings), Flyway Postgres
  schema with idempotency uniqueness, Docker Compose stack, CI
  verify green (8 unit + 2 integration tests against real Postgres).
  Transfer API and AI layer are later roadmap milestones, not yet
  shipped. Proof: https://github.com/Praansu/ledgercore

- Himalaya Ascent (creative web flagship): scroll-driven Three.js
  terrain journey from Kathmandu (1,400 m) to Everest (8,848 m),
  five fact-checked chapters, live altimeter rail tied to scroll,
  Organic Soft direction, deployed and verified live Jan 2, 2027.
  Honest pending items: 375px device visual check, bundle
  code-split (895 kB minified today).
  Proof: https://github.com/Praansu/himalaya-ascent
  Live: https://himalaya-ascent.vercel.app

- AI Research Agent + PDF Chat RAG: custom agent loop (no LangChain)
  routing between ChromaDB documents and web search with streamed
  tool calls; PDF upload-to-cited-answer RAG with SSE. Demo GIFs in
  each repo. Proof: https://github.com/Praansu/ai-research-agent ,
  https://github.com/Praansu/pdf-chat-rag

- Vehicle image classifier with honest evaluation: ResNet-18 over
  399 self-labelled images re-evaluated at 50.4% overall (per-class
  recall published with confusion matrix), FastAPI + Docker serving.
  Proof: https://github.com/Praansu/vehicle-image-classifier

- Demand predictor with leakage fix: found rolling-feature leakage
  (linear MAE 0.00), corrected to past-only features, re-ran:
  XGBoost/RF R² 0.94, linear R² 0.90, documented in repo.
  Proof: https://github.com/Praansu/demand-predictor-ml

- Portfolio site: Dark Luxury rebuild (flagship + 8 project rows,
  real GitHub data only), live demo links, honest numbers synced
  from repos. Proof: https://praansu.github.io

## In development (not resume claims yet)

- Himalaya Ascent polish (roadmap H2): GSAP parallax integration,
  bundle code-split, real 375px device check. No new claims until
  each lands.
- LedgerCore transfer API, security, reconciliation console and AI
  layer: roadmap milestones (L1-L4, AI-1/AI-2), not yet built. Add
  quantified claims only as each lands.
- ParkX Cloud (multi-lot SaaS): roadmap approved Jan 2, 2027;
  C1 tenancy not yet started. Add bullet only after hosted
  accounts/lot scoping ships.

## Working notes (not claims)

- Demo/test modes are labelled wherever they apply (Eco-Verda
  Stripe, ParkX payments, simulator mode).
- Contribution history was rebuilt from Dec 2026 with small daily
  real commits; early spikes predate the daily protocol.
