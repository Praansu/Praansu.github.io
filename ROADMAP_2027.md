# 2027 Production Roadmap (written Jan 2, 2027)

Goal for Dec 31, 2027: github.com/Praansu reads as a builder who ships
production-grade systems, not weekend demos. Every pinned repo runs
live or installs cleanly, is tested in CI, and says only true things.

This roadmap extends `GITHUB_UPGRADE_PLAN.md` (the Dec 2026 sprint log
and production charter). Where they overlap, this file wins for
Jan-Dec 2027 scheduling.

## Approvals (Jan 2, 2027)

- APPROVED flagship build: **ParkX Cloud SaaS** (multi-lot hosted
  parking product built on ParkX).
- Cadence: **everything in parallel slices** (flagship slices rotate
  with polish slices; see Daily protocol).
- NOT approved for 2027 scheduling (backlog ideas, revisit quarterly):
  EvalHub web explorer, RoadWatch Kathmandu, SignalWatch Thimi,
  InspectAI service. No work starts on these unless re-approved.

## Audit snapshot (Jan 2, 2027, live GitHub data)

- Account created Jun 2025. Followers 1, following 4, 15 public repos.
  Stars: ParkX 1, everything else 0. Visibility is the long game this
  roadmap plays honestly: no bought stars, no spam.
- Pins today: ParkX, vehicle-image-classifier, eco-verda, pdf-chat-rag,
  small-agent-reliability, ai-research-agent. (User web-UI task still
  pending: unpin eco-verda, pin nnunet-road-cracks.)
- Repo tiers by recent activity:
  - Active flagship tier: Praansu.github.io (portfolio, pushed Jan 1),
    Praansu (profile, Jan 1), eco-verda (Jan 1, live demo), 
    small-agent-reliability (Jan 1, sar-eval v0.2.0 released),
    ParkX (Jan 1, simulator demo live).
  - Polished Dec 2026: ai-research-agent, pdf-chat-rag (demo GIFs),
    health-guard-ml, demand-predictor-ml (honest reruns Dec 26),
    vehicle-image-classifier (honest 50.4% eval Dec 26).
  - Quiet since Dec 24: nnunet-road-cracks (gallery tooling done; no
    weights or dataset in repo).
  - Stale since summer/autumn 2026: vehicle-labeling-tool,
    ai-doc-summarizer (Sep), career-stability-analyzer,
    qgis-batch-extraction (Jul). Disposition decided in Q2 (see below).
- Size flags: Praansu.github.io ~79 MB and vehicle-image-classifier
  ~40 MB of GitHub-reported size (committed build assets and model
  history). Housekeeping item, not a rewrite: stop adding large
  artifacts, investigate portfolio repo contents on main in Q1.

## Production standard (the charter, applied all year)

A repo counts as production-grade only when: live demo or clean-clone
install works; CI tests green; honest README (architecture, real
numbers, limitations, demo/test modes labelled); auth basics correct
(no open operator endpoints on real-data servers, secrets via env,
webhooks signature-checked); versioned releases for tools; portfolio
and profile copy match repo state exactly.

## Daily protocol (parallel slices)

- 1 to 2 genuine commits per day from real work. No commit bombing,
  no splitting one change into ten fake commits, no backdating.
- Weekly rotation: Mon flagship slice, Tue polish slice, Wed flagship
  slice, Thu docs/tests slice, Fri flagship slice, Sat small public
  improvement, Sun 30-minute review (update this file's checkboxes,
  sync portfolio/profile if a feature landed).
- Nothing pushed unverified: tests/build pass first. If a day has no
  real work, skip it. A gap is normal; a fake commit is worse.
- Every sprint ends deployed and verified live where a demo exists.

## Quarter by quarter

### Q1 2027 (Jan-Mar): flagship foundation + finish polish
ParkX Cloud:
- C1 Tenancy foundation: user accounts for lot owners, lots scoped to
  an owner, dashboard lot picker (today the UI speaks only the 3-bay
  default lot), Postgres (Neon) on the hosted demo instead of /tmp
  SQLite, simulator extended from the default lot to any lot.
- Posture fixes on the public demo: bookings list is attendant-gated
  (401 for visitors today) so the public demo gets a read-only public
  view or a seeded demo tenant; favicon 404 fixed; health endpoint.
Existing repos polish (parallel slices):
- nnU-Net: standalone inference CLI plus expected-metrics table from a
  documented real run. Needs a weights/dataset decision from the user
  (none ships in repo today); until then, CLI works on user-supplied
  checkpoints and says so.
- ai-research-agent and pdf-chat-rag: one robustness fix each from
  actually running them (empty-PDF and error-path handling).
- Eco-Verda: starter real product photos for the 8 placeholder
  products (source assets needed from user; generated placeholders
  must be labelled as such if used at all).
- SAR: recorded `sar-eval run` subset rerun committed to the repo
  once Ollama is running on the dev machine.
Exit criteria: ParkX Cloud C1 deployed with accounts and lot picker;
nnU-Net CLI merged; robustness fixes shipped; Q1 review done.

### Q2 2027 (Apr-Jun): flagship hosted product
ParkX Cloud:
- C2 Hosted product: signup/login flow, seeded demo tenant, per-lot
  simulator fleets, public status pages per lot, deployment docs.
- C3 Billing-ready: per-lot pricing UI, test-mode Khalti/eSewa per lot
  (gateway code exists), booking lifecycle polish, graceful chatbot
  reply when Ollama and Groq are both unavailable.
Existing repos:
- Stale-repo disposition: one polish sprint each for
  vehicle-labeling-tool, ai-doc-summarizer, career-stability-analyzer,
  qgis-batch-extraction, or honest archival descriptions. Decide
  with evidence (which still run), not nostalgia.
- Vehicle classifier: eval-method notes (split, labelling process)
  completed; large-artifact policy documented.
- Portfolio size housekeeping investigated (see audit).
Exit criteria: ParkX Cloud signup-to-live-lot flow works on the
hosted demo; stale repos each have a decided disposition; first
real OSS contribution opened (see OSS track).

### Q3 2027 (Jul-Sep): flagship depth + charter pass on every repo
ParkX Cloud:
- C4 Hardware story: ESP32 photos and setup guide in README, N-bay
  firmware variants or documented limits, multi-lot analytics
  already in backend surfaced in UI.
All repos:
- Charter pass: every pinned repo checked against the production
  standard; gaps become the daily slices. CI green everywhere or
  plainly documented why not.
- Backlog re-approval review: user picks whether EvalHub, RoadWatch,
  SignalWatch, or InspectAI enters 2028 planning (notes below).
Exit criteria: 6 of 6 pins pass the charter checklist; ParkX Cloud
hardware guide published; OSS PR merged or explicitly in review.

### Q4 2027 (Oct-Dec): launch and finale
ParkX Cloud:
- C5 Launch polish: v1.0.0 release with changelog and tag, case-study
  writeup (architecture, simulator design, tenancy decisions),
  portfolio flagship row updated with live link and screenshot.
Everything:
- Profile and portfolio finale rewrite from final state (Feb 2027
  plan item pulled forward into this roadmap's finale, done calmly
  from evidence).
- Pins set to the strongest six by then-current evidence (expected:
  ParkX, small-agent-reliability, eco-verda, nnunet-road-cracks,
  pdf-chat-rag, vehicle-image-classifier).
- Year-end audit: every link clicked, every number traced to repo
  data, every demo re-verified. Write the 2028 roadmap from results.
Exit criteria: ParkX Cloud v1.0.0 released and live; profile reads as
one consistent story; zero dead links; zero unverifiable claims.

## ParkX Cloud: build spec (approved flagship)

Why this one: ParkX already has the hard parts (ESP32 firmware,
FastAPI backend, payments state machine, tests, simulator, live
demo). Cloud turns a single-lot demo into a hosted multi-tenant
product without inventing a new domain, and every phase ships
something demoable.

- C1 Tenancy (Q1): owner accounts on top of the existing operator
  key system (owners get keys scoped to their lots); `lots.owner`
  ownership; owner-scoped lot CRUD; dashboard lot picker; Postgres
  via DATABASE_URL on Vercel; simulator state per lot instead of
  default-lot only. Tests for scoping (owner A cannot read or drive
  owner B's lot).
- C2 Hosted product (Q2): signup flow creating a first lot plus a
  seeded simulator tenant so new users see a working lot instantly;
  public per-lot status view; docs for self-hosting (Docker path
  already exists).
- C3 Commerce (Q2): per-lot pricing already exists in backend; add
  pricing UI, booking-to-payment lifecycle on hosted lots, order of
  operations kept server-verified only.
- C4 Hardware (Q3): real ESP32 setup photos, wiring and flashing
  guide refresh, honest limits (analytics tracked_bays) resolved or
  documented in UI.
- C5 Launch (Q4): v1.0.0, changelog, case study, portfolio flagship
  treatment equal to Small Agent Reliability.

Hard rules for ParkX Cloud: simulator endpoints stay open only in
simulator mode per lot; real lots always key-gated; no real payments
until merchant credentials exist (test mode labelled).

## Existing repo tracks (parallel slices, all year)

- small-agent-reliability: recorded CLI rerun (Q1), paper polish,
  keep RESULTS numbers as the single source of truth. EvalHub only
  if re-approved.
- eco-verda: real photos (Q1-Q2, user assets), Stripe test keys
  (user step, then webhook verified live with test clock), reviews
  done, seller dashboard done. Support-only after Q2 unless a bug
  appears.
- ParkX (pre-Cloud): the Cloud track above absorbs it; ESP32 photos
  move to Q3 hardware phase.
- nnunet-road-cracks: inference CLI and documented metrics (Q1,
  blocked on user weights/dataset decision). RoadWatch only if
  re-approved after a real run exists.
- vehicle-image-classifier: complete eval notes (Q2), keep the
  honest 50.4% framing everywhere.
- ai-research-agent / pdf-chat-rag: robustness fixes (Q1), then
  maintain. Demo GIFs already shipped.
- health-guard-ml / demand-predictor-ml: supporting tier, maintain
  only; no new claims without reruns.
- Stale four (vehicle-labeling-tool, ai-doc-summarizer,
  career-stability-analyzer, qgis-batch-extraction): decide in Q2,
  polish or archive honestly.

## Open-source track (credibility, all year)

- Goal: 2 merged upstream PRs by Dec 2027, from real bugs encountered
  in this work (for example in FastAPI, Ollama tooling, or nnU-Net
  ecosystem utilities). Small, correct, tested PRs only; no drive-by
  spam. Each merged PR gets a line in the profile README.
- Hacktoberfest (October) is the natural deadline, not the reason.

## Building in public (honest visibility)

- One short writeup per quarter from real work (what shipped, what
  broke, numbers). Platform chosen by user when the first is due.
- Stars and followers are outcomes, never targets to buy or farm.

## Backlog ideas (not approved, no work scheduled)

- EvalHub: interactive explorer/API over SAR results. Data-ready;
  revisit Q3 review.
- RoadWatch Kathmandu: crack map from real nnU-Net predictions.
  Blocked on weights/dataset run.
- SignalWatch Thimi: traffic analytics from user-recorded junction
  video. Blocked on footage.
- InspectAI: inspection service productizing CV repos. Revisit if
  RoadWatch or nnU-Net CLI momentum makes it natural.

## Year-end definition of done (Dec 31, 2027)

- ParkX Cloud v1.0.0 live with accounts, multi-lot, simulator fleets.
- Six pins, each passing the production charter checklist.
- Contribution graph: steady small real commits most days of the year.
- Every claim on profile/portfolio traces to a repo, a release, a
  test run, or a live demo. Nothing else.
