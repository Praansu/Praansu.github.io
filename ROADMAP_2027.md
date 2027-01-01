# 2027 Production Roadmap (written Jan 2, 2027, revised same day)

Goal for Dec 31, 2027: github.com/Praansu reads as a builder who ships
production-grade systems, not weekend demos. Every pinned repo runs
live or installs cleanly, is tested in CI, and says only true things.
The resume and profile are maintained from evidence as work lands.

This roadmap extends `GITHUB_UPGRADE_PLAN.md` (Dec 2026 sprint log and
production charter). For Jan-Dec 2027 scheduling, this file wins.

## Approved tracks (user-approved, Jan 2, 2027)

1. **ParkX Cloud SaaS** — multi-lot hosted parking product (flagship).
2. **Himalaya Ascent** — immersive 3D scroll-storytelling web
   experience (Three.js + GSAP + Lenis + Motion, full immersive depth).
3. **LedgerCore + AI** — Java 21 / Spring Boot double-entry payment
   ledger with an evaluated AI layer (reconciliation copilot, anomaly
   detection, natural-language queries). Foundation files exist
   locally, paused at scaffold stage, not yet compiled or pushed.

All three run in parallel slices (below). Everything else is either
maintenance of existing repos or parked ideas (next section).

## Idea parking lot (presented, NOT picked, no work scheduled)

SignBridge (browser sign-language practice), EarthWatch Nepal (USGS
seismic map; local scaffold paused), Satellite Globe, SignalWatch
Thimi (needs user footage), SajiloStay (homestay booking), EvalHub
(SAR results explorer), RoadWatch Kathmandu (needs real predictions
run), InspectAI, FleetPulse (Kafka telemetry), DocuMind (Spring AI
RAG), TaskForge (job scheduler), NotifyHub, ExamBoard (Java LMS).
At each quarterly review the user may promote at most ONE parked idea
into an active track, replacing or queueing behind current tracks.

## Audit snapshot (Jan 2, 2027, live GitHub data)

- Account created Jun 2025. Followers 1, following 4, 15 public repos.
  Stars: ParkX 1, everything else 0. Visibility is earned slowly and
  honestly: no bought stars, no spam contributions.
- Pins today: ParkX, vehicle-image-classifier, eco-verda,
  pdf-chat-rag, small-agent-reliability, ai-research-agent.
  (Pending user web-UI task: unpin eco-verda, pin nnunet-road-cracks.)
- Active tier: portfolio site, profile README, eco-verda (live),
  small-agent-reliability (sar-eval v0.2.0 released), ParkX
  (simulator demo live) — all pushed Jan 1-2, 2027.
- Polished Dec 2026: ai-research-agent, pdf-chat-rag (demo GIFs),
  health-guard-ml, demand-predictor-ml (honest reruns),
  vehicle-image-classifier (honest 50.4% eval).
- Quiet: nnunet-road-cracks (tooling done; no weights/dataset in repo).
- Stale since summer/autumn 2026: vehicle-labeling-tool,
  ai-doc-summarizer (Sep); career-stability-analyzer,
  qgis-batch-extraction (Jul). Disposition decided in Q2.
- Size flags: Praansu.github.io ~79 MB, vehicle-image-classifier
  ~40 MB GitHub-reported size. Housekeeping: stop adding large
  artifacts; investigate portfolio repo contents in Q1.

## The anti-weekend-project bar (applies to every flagship phase exit)

A phase is not done when it demos on the author's machine. It is done
when ALL of these hold:
- Architecture documented (README diagram + design notes);
  limitations named in plain language.
- Unit tests plus integration tests where data/services are involved,
  green in CI on every push (Testcontainers where Docker service
  dependencies exist).
- Security basics reviewed: authn/authz on every non-public endpoint,
  secrets only via env, webhook signatures verified, input validated,
  AI features (LedgerCore) advisory-only with audit logging.
- Observability: health endpoint, structured logs, metrics exposed
  (Actuator/Micrometer for Java; status endpoint for others).
- One-command run from a clean clone (Docker Compose or documented
  installer), exercised by actually following the README steps.
- Deployed demo URL (or documented reason none exists yet, e.g.
  needs user-held credentials), verified live by the author.
- Tagged release with changelog at milestone completion.
- Screenshot/GIF/short demo evidence in README.
- Portfolio row and profile line updated from verified state, and a
  bullet added to RESUME_EVIDENCE.md with its proof link.

Finish-or-fold checkpoint: at each quarter review, any flagship that
missed its phase exit criteria two quarters running gets scope-cut
to the demoable core or folded back into maintenance. No zombie
projects carrying resume claims they have not earned.

Tutorial tells that fail the bar: CRUD-only scope, no tests, no CI,
no deployment, README claiming features the code does not have,
unexplained demo-mode behaviour.

## Human craft standard (added Jan 2, 2027, strict user directive)

Nothing shipped may look AI-generated — code, commits, docs, design,
or process. Review every diff as a skeptical hiring manager would:
"Would a competent human engineer write this, commit this, ship this?"
- Code reads hand-written: names from the domain, comments only
  where a human would need them (why, not what), no boilerplate
  padding, no over-abstraction, error messages in plain words.
- Commits are plain lowercase sentences about the actual change
  (existing style), sized like real work in irregular increments.
  No templated messages, no emoji, no generated summaries pasted in.
- READMEs sound like the author: specific numbers, named failures,
  honest limitations. No marketing superlatives, no buzzword soup,
  no identical template stamped across repos; each README may differ.
- Design stays anti-template (see the banned list in
  GITHUB_UPGRADE_PLAN.md): real content, asymmetry, specific details,
  no perfect symmetry, no placeholder gloss.
- Process is visible and honest: failures recorded (see the SAR
  DA-1 harness bug), corrections made openly (see the Jan 2 2027
  ParkX roadmap revision), verified-live claims only, dated entries.
- Prefer creative, additive upgrades over cosmetic tweaks when a
  choice exists: new capability, better demo, harder engineering.
- Sunday review includes an anti-AI audit: skim the week's diffs,
  commits, and READMEs; anything that reads generated gets rewritten
  by hand before it ships further.

## Daily protocol (parallel slices)

- 1 to 2 genuine commits per day from real work. No commit bombing,
  no splitting one change into ten fake commits, no backdating.
- Weekly rotation:
  - Mon: ParkX Cloud slice
  - Tue: LedgerCore slice
  - Wed: Himalaya Ascent slice
  - Thu: existing-repo polish slice (rotating repo)
  - Fri: deepest flagship slice (rotates by quarter priority)
  - Sat: public improvement (docs, tests, small OSS fix)
  - Sun: 30-minute review — update this file, sync portfolio/profile
    if a feature landed, update RESUME_EVIDENCE.md.
- Nothing pushed unverified: tests/build pass first. If a day has no
  real work, skip it. A gap is normal; a fake commit is worse.
- Every slice ends deployed and verified where a demo exists.

## Track A: ParkX Cloud SaaS

Why: ParkX already has firmware, backend, payments state machine,
tests, simulator, and a live demo. Cloud turns it into a hosted
multi-tenant product (C1-C5 as originally specified):
- C1 Tenancy (Q1): owner accounts on the operator-key system, lots
  scoped to owners, dashboard lot picker, Postgres on the hosted
  demo, simulator per lot. Security tests: owner A cannot access
  owner B's lots. (Started Jan 2, 2027: per-lot simulator state and
  the dashboard picker shipped first, commit fbeeb2f to ParkX,
  deployment dpl_CdmxgcqdUkNmsdMuJBH6m3SMiiye, suite 34 tests,
  live isolation verified between main/downtown/riverside. Accounts,
  owner scoping and Postgres remain for the next C1 slices; the
  public lot list for the picker is deliberate demo behaviour,
  documented in the ParkX README.)
- C2 Hosted product (Q2): signup flow with seeded demo tenant,
  public per-lot status view, deployment docs.
- C3 Commerce (Q2-Q3): per-lot pricing UI, test-mode Khalti/eSewa
  per lot, booking lifecycle polish, graceful chatbot degradation
  when Ollama/Groq are both unavailable.
- C4 Hardware (Q3): real ESP32 photos, setup guide refresh, honest
  tracked-bays limits in UI.
- C5 Launch (Q4): v1.0.0 release, changelog, case-study writeup,
  portfolio flagship treatment.

## Track B: Himalaya Ascent (creative web flagship)

Form: a scroll-driven ascent of Nepal's altitude ladder. A pinned
WebGL terrain (Three.js, procedural Himalaya ridge, paper-warm
Organic Soft direction from the scaffold) evolves as the visitor
scrolls from Kathmandu Valley (1,400 m) through the Middle Hills,
the high foothills and the great ranges to Everest (8,848 m). GSAP
ScrollTrigger drives chapters and the terrain journey; Lenis gives
smooth scroll; Motion handles micro-interactions; a fixed altimeter
rail reads out live altitude and temperature lapse. Real geography
facts per chapter, no stock-photo slideshow, no generic template.
- H1 (Q1): scaffold (done: direction organic-soft, deps installed,
  plugin-react pin fixed), terrain shader v1, hero + first two
  chapters, altimeter rail, build + screenshots at 1280/375 clean.
- H2 (Q1-Q2): remaining chapters, snowline/fog progression, chapter
  reveals via line-mask IntersectionObserver (never whileInView on
  the translated span), reduced-motion path, mobile pass.
- H3 (Q2): deployed v1.0 (Vercel), README case study with stack and
  techniques, performance budget noted (pixel ratio cap, pause when
  hidden), tagged release.
- H4 (Q3-Q4): polish from real-user feedback, portfolio feature
  block. No new feature creep after H3 without a roadmap amendment.

## Track C: LedgerCore + AI (Java flagship)

Form: double-entry payment ledger and reconciliation engine in
Java 21 / Spring Boot 3, Postgres + Flyway, JWT security, seeded
with Khalti/eSewa test-mode gateways, plus an evaluated AI layer.
The AI advises; ledger invariants decide. Every AI output is stored
with model, confidence, and timestamp; humans approve resolutions.
- L0 (Q1): finish foundation already drafted locally (pom, domain
  rules: balanced journals, exact-money postings), Maven wrapper
  committed, domain tests green, public repo pushed. Exit: mvn test
  green from a clean clone following the README.
- L1 (Q1-Q2): persistence (JPA entities, Flyway V1), accounts and
  transfer API with idempotency keys, OpenAPI docs, Testcontainers
  integration tests in CI (mvn verify).
- L2 (Q2): security (JWT access + refresh rotation, role checks),
  gateway webhook endpoints with signature verification, outbox
  pattern for payment events, Actuator metrics.
- L3 (Q2-Q3): reconciliation jobs (scheduled comparison of ledger
  vs gateway records, break classification rules first), admin
  console UI (journal graph, reconciliation diff view, chaos
  buttons: duplicate/delay/replay webhooks), Docker Compose demo
  hardened, load sanity check documented.
- AI-1 (Q3): reconciliation copilot (rule-first classification +
  Smile-based classifier on labelled scenarios), anomaly scoring
  (velocity/round-amount/new-counterparty features), golden-dataset
  eval harness with precision reported in README. AI off by default
  in demo mode; rules-only fallback labelled in UI.
- AI-2 (Q3-Q4): natural-language query (structured filter output,
  allowlist-validated, never raw SQL) via Spring AI ChatModel
  abstraction (Ollama locally, provider swapped by config), daily
  reconciliation digest. Eval suite extended; failures documented.
- L4 (Q4): v1.0.0 release (core) with AI layer at v1.1/v1.2 tags as
  they land, case-study writeup, portfolio flagship row.

## Track D: existing repos, side by side all year

- small-agent-reliability: recorded `sar-eval run` rerun (Q1, needs
  Ollama running on the dev machine), paper polish, RESULTS.md stays
  the single source of numbers. EvalHub only if promoted from park lot.
- eco-verda: real product photos for 8 placeholders (Q1-Q2, user
  assets; generated images labelled if ever used), Stripe test keys
  with live webhook verification (user-owned step), support-only
  after Q2. Reviews and seller dashboard already shipped.
- nnunet-road-cracks: standalone inference CLI + documented metrics
  table (Q1). Blocked on the user's weights/dataset decision; until
  then the CLI targets user-supplied checkpoints and says so.
- vehicle-image-classifier: complete eval-method notes (Q2: split,
  labelling process, per-class table exists), keep 50.4% framing.
- ai-research-agent / pdf-chat-rag: one robustness fix each (Q1:
  empty-PDF and error-path handling), then maintain.
- health-guard-ml / demand-predictor-ml: supporting tier, maintain
  only; no new claims without reruns.
- Stale four (vehicle-labeling-tool, ai-doc-summarizer,
  career-stability-analyzer, qgis-batch-extraction): Q2 disposition
  sprint — polish what still runs or annotate/archive honestly.
- ParkX (pre-Cloud): absorbed by Track A; ESP32 photos in C4 (Q3).

## Track E: profile and resume (continuous)

- RESUME_EVIDENCE.md (in this repo) is the living evidence log: one
  bullet per shipped milestone with its proof link (release, demo,
  CI run, test count). Updated every Sunday review; nothing enters
  the resume without a link here first.
- Profile README: synced at each flagship milestone (already synced
  Jan 2 for sar-eval, simulator demo, Eco reviews). Full rewrite
  only at Q4 finale, from evidence.
- Portfolio site: row updated whenever real state changes (demo
  links, honest numbers); full finale pass in Q4.
- One public writeup per quarter from real shipped work (platform
  chosen by user when the first is due). No bought stars/followers.

## Open-source track (credibility, all year)

Goal: 2 merged upstream PRs by Dec 2027 from real bugs encountered
in this work (Spring, Ollama-adjacent, nnU-Net ecosystem). Small,
correct, tested PRs only — no drive-by spam. Each merged PR earns a
profile line. Hacktoberfest (October) is the deadline, not the reason.

## Quarters at a glance

- Q1: Cloud C1 tenancy starts; Himalaya H1-H2 to deployable ascent;
  LedgerCore L0-L1 green and public; nnU-Net CLI + agent/RAG
  robustness fixes; stale-repo review prepared.
- Q2: Cloud C2-C3 hosted product; Himalaya H3 v1.0 deployed;
  LedgerCore L2-L3 (security, webhooks, reconciliation, console);
  Eco-Verda photos/Stripe test verification; stale-four disposition;
  first OSS PR opened.
- Q3: Cloud C4 hardware story; LedgerCore AI-1 (copilot + anomaly +
  evals); charter pass on all six pins; parked-idea re-approval
  review (max one promotion).
- Q4: Cloud C5 v1.0 launch; LedgerCore AI-2 + v1.0/v1.1 releases;
  Himalaya polish; profile/portfolio/resume finale; year-end audit
  (every link clicked, every number traced, 2028 roadmap written).

## Year-end definition of done (Dec 31, 2027)

- ParkX Cloud v1.0.0 live (accounts, multi-lot, simulator fleets).
- Himalaya Ascent v1.0 live with case study.
- LedgerCore core released, AI layer released and evaluated.
- Six pins, each passing the production charter checklist.
- Contribution graph: steady small real commits most days.
- RESUME_EVIDENCE.md backs every resume/profile claim with a link.
- Zero dead links, zero unverifiable claims, zero fake metrics.
