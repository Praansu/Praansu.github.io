# GitHub + Portfolio Upgrade Plan (started Dec 22, 2026)

> Jan-Dec 2027 schedule: see `ROADMAP_2027.md` (approved Jan 2, 2027:
> ParkX Cloud SaaS flagship, parallel-slices cadence). This file
> remains the Dec 2026-Jan 2027 sprint log and charter.

Goal: make github.com/Praansu look qualified, real, and impressive over
upcoming days. Small realistic daily commits, one bigger project upgrade at
a time. No fake metrics, no AI gloss.

## Already done (Dec 22)
- Portfolio rebuilt and live at https://praansu.github.io (Dark Luxury,
  flagship Small Agent Reliability + 8 project rows incl. Eco-Verda)
- Profile README rewritten clean at github.com/Praansu
- Topics added to 9 repos; README fixes pushed for
  vehicle-image-classifier and pdf-chat-rag
- STILL USER TASK (30 sec, web UI only): unpin eco-verda, pin
  nnunet-road-cracks on the profile page.

## Repo improvement ranking (what can become big/impressive)

1. **small-agent-reliability (flagship, already substantial)**
   137 files, 9 models, ~855 trials, temperature sweep, LaTeX paper draft in
   paper/. Needs its results SURFACED: one-page RESULTS.md with the table
   (size vs reliability r=-0.18, Qwen2.5-Coder 85% composite, Gemma2-9B 15%),
   2-3 publication figures embedded in README, link paper PDF build in CI.
   Then: rerun a small reproducible subset documented end to end.
   (Dec 22: RESULTS.md + 3 figures pushed, a862d7c. Paper CI build and
   documented subset rerun still pending.)
2. **eco-verda (full-stack web commerce)**
   Next.js 16 + TS + Prisma/Mongo + NextAuth + Stripe + cart/orders pages
   exist. README honestly says: checkout button only, webhooks WIP, seller
   dashboard half built. Upgrade = finish Stripe webhook + order
   persistence, deploy a live demo (Vercel), screenshots in README.
   This becomes the web-dev proof project.
3. **ParkX (smart parking, only repo with tests)**
   Add: architecture diagram, photos/GIF of ESP32 setup, dashboard
   screenshot. Tests already exist (test_auth, test_lots, test_payments).
4. **nnunet-road-cracks**
   Clean packaging. Add: sample before/after segmentation gallery images
   in README, expected metrics table from a real run.
5. **ai-research-agent + pdf-chat-rag**
   Add: 20-second demo GIF/screenshot each. Both are FastAPI + streaming,
   easy to capture locally.
6. **vehicle-image-classifier**
   40MB repo (history bloat: models committed?). Add demo screenshot of
   prediction UI, confusion matrix figure. Consider gitignore for large
   artifacts going forward.
7. **health-guard-ml / demand-predictor-ml**
   Notebook-level. Add results table + SHAP/EDA figure to README top.
   Lower priority; fine as supporting ML work.

## Day-by-day steps
- Day 1 (Dec 22): Eco-Verda added to portfolio (done, live Dec 22).
  Plan written (this file).
- Day 2 (Dec 22): SAR RESULTS.md + figures in README (done, pushed
  as a862d7c to Praansu/small-agent-reliability: capability table with
  Wilson CIs, composite table with Wilson + bootstrap CIs, Fisher/BH
  results, correlation CIs, 3 figures embedded). Live portfolio bundle
  verified serving Eco-Verda row.
- Day 3 (Dec 23): Eco-Verda code DONE and pushed (92e5ad5 to
  Praansu/eco-verda). Was broken: checkout POSTed to nonexistent
  /api/orders, Stripe lib unused, next.config static export broke auth.
  Now: POST /api/orders (auth, server-side total, stock check, order +
  items in transaction, cart cleared), Stripe Checkout session in NPR
  when STRIPE_SECRET_KEY set else demo mode returning order id, webhook
  /api/webhooks/stripe (signature verified, checkout.session.completed
  marks paid + decrements stock idempotently, expired cancels pending),
  Order gained stripeCheckoutSessionId/paymentIntentId, checkout and
  order pages show cancelled/paid banners, README rewritten honest
  (SQLite not MongoDB, DB cart, no Radix/Docker claims, seed step),
  8 missing seed images pointed at eco.jpg placeholder + UI fallback.
  Verified locally end to end: register, login, add to cart, demo
  checkout lands on pending order; signed webhook test flips order to
  paid, stock 100 to 99, resend changes nothing; products page has zero
  image 404s; npm run build passes. LIVE DEMO DONE (Dec 23):
  Neon eco-verda-db provisioned via Vercel integration, schema
  provider switched to postgresql (e9c6f98), db push + seed done
  (15 products), NEXTAUTH_SECRET/NEXTAUTH_URL set on project,
  deployed to production at https://eco-verda.vercel.app
  (dpl_FbN8FNeWmyxB8FAZS7q1u6PQBfVt), verified public with
  products rendering. Repo homepage set to the live URL. Demo
  login admin@ecoverda.com / admin123. Stripe runs in demo mode
  until real test keys are added (no keys set).
- Day 4 (Dec 24): nnU-Net + ParkX done. nnunet-road-cracks has no sample
  data or weights, so instead of fake gallery images it got
  make_gallery.py (builds photo | ground truth | prediction | overlay
  sheets from a finished run, draws overlays itself if needed), tested
  locally on synthetic fixtures that were deleted after, plus a README
  section saying plainly that no dataset ships with the repo (fced787).
  ParkX README now has a Mermaid architecture diagram replacing the ASCII
  one, and docs/dashboard.png: a real screenshot from running the backend
  locally (all bays free, Blynk offline banner visible, captioned as such)
  (b7758b2). ParkX tests still pass (20 passed).
- Day 5 (Dec 25): Demo GIFs done for both. pdf-chat-rag 29a0f43 and
  ai-research-agent 7fed9ff. Found while recording: Groq retired the
  Llama 3 deployments both apps called (llama-3.3-70b-versatile and
  llama-3.1-8b-instant now 404). Model names moved to the GROQ_MODEL env
  var (default openai/gpt-oss-20b) in both repos, READMEs corrected, and
  ai-research README's wrong `python main.py` run command fixed to
  `python -m uvicorn backend.main:app --port 8000`. GIFs recorded live
  locally against Groq with a generated one-page test PDF: pdf-chat
  upload -> indexed -> cited answer; agent upload -> indexed ->
  search_documents tool call -> summary. Groq key stored as the
  GROQ_API_KEY user env var on this machine (never printed).
- Day 6 (Dec 26): DONE. vehicle-image-classifier re-evaluated honestly:
  released weights over the 399-image labelled set score 50.4% overall
  (bus 55.6, car 47.0, motorcycle/bike 72.0, truck/van 27.0 recall),
  not the ~90% from the original val split which is not in git. Added
  scripts/evaluate.py, docs/confusion_matrix.png, docs/prediction.png
  (live Swagger prediction), corrected README results (617a8ce).
  health-guard-ml: tables already honest (single 0.87 vs CV 0.79); added
  SHAP plot embed at README top (6114571). demand-predictor-ml: found
  rolling-feature leakage (linear MAE 0.00 before fix), shifted rolling
  features to past hours only, reran pipeline: linear MAE 15.80 R2 0.90,
  RF 12.94/0.94, XGB 12.90/0.94; added prediction plot + data/models
  .gitkeep (fresh clone quick-start bug) (ba0ee0a).
- Day 9-10 (profile part done early, Dec 26): profile README refreshed
  and pushed (Praansu/Praansu 2852a57): header SVG picture added,
  vehicle classifier corrected to measured 50.4%, ParkX guardrail claim
  removed (repo says none yet), SAR updated to 45 tasks / 9 models /
  855 trials with headline numbers, Eco-Verda promoted to featured with
  live demo link, LangChain removed from stack line, duplicate Research
  section dropped. Repo descriptions fixed too: vehicle (no more 90%),
  portfolio site (Vite + React, not Next.js), eco-verda, ParkX, SAR.
  Verified live on github.com/Praansu. Still pending from Day 9-10:
  Eco-Verda README screenshots.
- Aviyaan Tech removal (Dec 26, user left the internship): profile README
  rebuilt as tables with no Aviyaan mentions (755d1c8), stale template copy
  .github/profile-README.md deleted (1124e7f), portfolio site updated
  (635ea248, gh-pages 355313b, verified live bundle index-CuvZYIz3.js with
  no Aviyaan text; flagship copy also corrected fourteen tasks to
  forty-five). Background section now BSc at Islington + independent
  builder only.
- Ongoing: one small real commit per day minimum to rebuild the
  contribution graph honestly (no bursts).

## Rules
- Everything real: only numbers that exist in repo data/README.
- Portfolio copy must match repo state after each upgrade (update rows
  when features land).
- No em-dashes in portfolio copy.

## Production-scale charter (added Jan 2, 2027, user direction)

From now on "done" for a repo means production-grade, not demo-grade.
A project counts as proper level only when all of these hold:
- Runs live somewhere public (demo URL) or installs and runs from a
  clean clone with documented commands; no dead links.
- Automated tests in CI, green on every push (or a documented,
  reproducible run where live services are required, stated plainly).
- Honest README: real architecture, real numbers, limitations named,
  demo mode and test mode labelled wherever they apply.
- Auth and security basics where relevant (no open operator endpoints
  on real-data servers, secrets only via env, webhooks verified).
- Versioned release (tag plus changelog) for packaged tools.
- Portfolio and profile copy match repo state exactly; a claim with
  no repo evidence behind it does not ship.

Flagship tracks under this charter:
- A. small-agent-reliability -> sar-eval toolkit. DONE Jan 2 2027:
  v0.2.0 (commit b2dc69a plus GitHub release), 11 CLI tests in CI,
  stdlib core with eval extras for model runs. Remaining: recorded
  `sar-eval run` subset rerun output once Ollama is running on the
  dev machine (verified not running Jan 2; CLI exits 2 with a clear
  message until then), paper polish.
- B. eco-verda -> production commerce. Done so far: live demo, seller
  dashboard, reviews (commit dccb0b2 Jan 2 2027, deployment
  dpl_73DZpbBAeeJAHDHF6ib1ms3bNYva; full post/edit/delete cycle
  verified in browser locally, guest prompt verified live). Remaining:
  real product photos for the 8 placeholder products, Stripe test keys
  (user-owned step), order emails if time allows.
- C. ParkX -> production demo. Simulator plus live demo DONE Jan 2
  2027 (see Phase 2 entry). Remaining: ESP32 photos (Phase 3),
  graceful chatbot reply on the hosted demo when Ollama and Groq are
  both unavailable.
- D. RoadWatch Kathmandu (Phase 3 candidate, not started): blocked on
  real weights and dataset decisions. No fabricated detections; only
  build once a documented real predictions dataset exists.

## Long-term roadmap (written Dec 24, 2026)

Goal: by end of February 2027 the profile reads as one consistent story:
a CS student who ships real ML systems, full-stack web apps, and hardware
projects, with live demos and honest results behind every claim.

### Daily commit protocol (applies to every phase)
- 1 to 2 genuine commits per day, from real work done that day. No
  commit bombing, no backdated tricks, no splitting one change into ten
  fake commits.
- Mix the types across a week: a bug fix, a test, a README correction, a
  small feature, a figure or results table, a cleanup refactor. Variety
  is what makes a graph look human.
- Commit messages say what actually changed and why, in plain lowercase
  style, e.g. "point 8 seed products at eco.jpg, their photos were missing
  and the grid 404d". No templated perfect messages, no emoji, no
  generated summaries pasted in.
- Nothing gets pushed unverified: build or tests must pass first, same
  as a human would check before pushing.
- If a day has no real work, skip the day. A gap is normal; a fake commit
  is worse than a gap.
- Sundays: quick review. Does portfolio copy still match repo state?
  Update rows if a feature landed that week.

### Phase 1: polish what exists (Dec 24 to Jan 4)
Turn every repo into something a reviewer trusts in 60 seconds.
- Day 4: nnU-Net before/after gallery in README; ParkX architecture
  diagram + dashboard screenshot.
- Day 5: 20-second demo GIFs for ai-research-agent and pdf-chat-rag.
- Day 6: vehicle-image-classifier confusion matrix figure + prediction
  screenshot; gitignore large model artifacts going forward.
- Day 7: health-guard-ml and demand-predictor-ml results tables + one
  key figure each at the top of the README. (Done Dec 26 as Day 6:
  health already honest, SHAP embed added 6114571; demand leakage fix
  and honest rerun ba0ee0a. Label corrected so the plan matches reality.)
- Day 8: small-agent-reliability paper PDF built in CI, plus a documented
  reproducible subset rerun (commands, expected output, time taken).
  (Done Dec 30, commit 25ba710: CI already existed and was green, but only
  triggered on paper changes and left the PDF as a 90-day artifact. Now it
  also triggers on figure changes and publishes to a rolling
  paper-latest release, verified live with main.pdf. Required setting repo
  workflow permissions to write, which they were not. Subset rerun is
  code/run_subset.py: first task per category across all 8 categories,
  llama3.2:3b greedy seed 42 on local Ollama, 4 of 8 passed in 263s.
  DA-1 hit a real harness bug in the data tool and is recorded as a fail,
  not hidden. REPRODUCE.md documents commands, table, and caveats.)
- Day 9: Eco-Verda README screenshots of storefront, cart, order page.
  (Done Dec 30, commit 5d77c89: captured from the live demo after signing
  in with the demo account. Storefront, cart, and a real demo order page
  with the placed toast visible. README states live demo URL and demo
  mode payments plainly. Phase 1 polish is now complete.)
- Day 10: profile README refresh so it links the live Eco-Verda demo and
  the SAR results; contribution graph check.

### Phase 2: one real feature sprint per major repo (Jan 5 to Jan 25)
- eco-verda: replace placeholder product photos with real ones (8
  products still use eco.jpg), finish the seller dashboard (add/edit
  products, order list), product reviews if time allows. Stripe stays in
  demo mode until real test keys exist; copy must keep saying demo.
  (Seller dashboard DONE Dec 30, commits 2bcaa36 + 45f7d6e: User.role
  field, admin-only /seller with product add/edit/delete, category
  create, revenue and order counts, all-orders list with manual status
  controls, Seller header link for admins only. Schema pushed to Neon,
  demo admin promoted, deployed dpl_CipFSYeirS45nR9D2XGt94Y5BZvA.
  Verified live: created and deleted a test product through the real
  form. Reviews DONE Jan 2 2027 (dccb0b2): signed-in users post, update
  or delete their one review per product, average rating on the product
  page. Verified end to end in browser (post 5 stars, edit to 4 stars
  as an upsert still one review, delete clean) and deployed
  dpl_73DZpbBAeeJAHDHF6ib1ms3bNYva, guest prompt verified live.
  Remaining in this sprint: real product photos.)
- ParkX: simulator mode so the dashboard runs without an ESP32, seeded
  demo data, deployed dashboard demo if it holds up.
  (DONE Jan 2 2027, commit 37f5f58 to Praansu/ParkX. PARKX_SIMULATE=1
  (PREDICT_PARK_SIMULATE also accepted) skips Blynk polling and
  parking_backend/simulator.py publishes virtual snapshots in the same
  shape as real hardware. /api/status gains simulation:true and
  source:simulation; actions fill/clear/gate/occupy/free/entry/exit/
  gate_off/reset via POST /api/simulate, POST /api/simulate/seed loads
  the demo state (bay 1 and 3 occupied, bay 2 free, gate open). The
  simulate endpoints are open only in simulator mode; with it off the
  owner-key guard still applies. 9 new tests in tests/test_simulator.py,
  full suite 29 passed. Deployed live at https://parkx-rho.vercel.app
  (deployment dpl_5BemfbH8gAwhkNaQauGS5TLxekRx; the plain
  parkx.vercel.app name is unavailable to this account, so Vercel
  assigned parkx-rho. api/index.py forces simulator mode with SQLite
  in /tmp, so demo data resets on cold start and the seed reapplies;
  README states this. Note: no catch-all rewrite in vercel.json by
  design, Vercel FastAPI routing uses the original paths and a rewrite
  to /api/index.py 404s every route.) Verified live in browser:
  seeded 1/3 free, gate open, amber simulator banner and chip visible.
  README gained a Running without hardware section,
  docs/simulated-dashboard.png screenshot, and the live demo link;
  repo homepage set to the demo URL. Portfolio rows corrected the
  same day (vehicle classifier to the measured 50.4%, ParkX guardrail
  claim removed and simulator demo linked, Eco-Verda demo-mode wording
  and live demo linked, LangChain dropped from the stack line), built
  as index-BruBQiNL.js and verified live on praansu.github.io
  (gh-pages 789c903). Deployed dashboard demo now exists, so the
  Phase 3 ParkX item shrinks to ESP32 photos only. This entry replaces
  an earlier Jan 2 note that claimed the sprint done before the code
  had landed; everything above was re-verified against the repos and
  the live sites.)
- nnunet-road-cracks: standalone inference script + CLI, expected metrics
  table from a documented real run, sample predictions folder.
- vehicle-image-classifier: honest eval notes (self-labelled 400 images,
  split method), per-class results table, clean requirements.
- ai-research-agent / pdf-chat-rag: one small robustness fix each based
  on actually running them (error handling, empty-PDF edge case).

### Phase 3: big showcase builds (Jan 26 to Feb 20)
Build on top of existing strengths, pick two, finish them properly:
1. RoadWatch: Kathmandu road-crack map. Run the nnU-Net model over
   street-level tiles, plot detections on a Leaflet map with severity
   list. This reuses the road-crack work and makes it visible.
2. Small-agent eval toolkit: package the SAR harness as an installable
   local CLI with a generated results table, so anyone can rerun the
   benchmark subset. Turns a paper repo into a tool other people use.
   (DONE Jan 2 2027 as sar-eval v0.2.0, see charter track A.)
3. ParkX live demo: the simulator dashboard from Phase 2 deployed, with
   photos of the real ESP32 setup in the README.
Eco-Verda seller dashboard completion is the fallback if a build stalls.

### Phase 4: profile and portfolio finale (Feb 21 to Feb 28)
- Portfolio rows updated with live demo links, screenshots, and final
  honest numbers from every repo.
- Profile pins set to the strongest six (SAR, nnU-Net, ParkX, Eco-Verda,
  pdf-chat-rag or RoadWatch, vehicle classifier).
- Profile README rewritten once, calmly, from the final state. No claims
  that a repo cannot back up.
- Final check: every link works, every number traces to repo data, no
  placeholder text anywhere.

### What "done" looks like
- Contribution graph: steady small commits most days, grown from real
  work only.
- Every pinned repo: working code, honest README with a demo or results,
  tests or a documented run, no dead links.
- Portfolio: matches the repos exactly, with live demos where they exist.
