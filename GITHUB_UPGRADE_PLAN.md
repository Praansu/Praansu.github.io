# GitHub + Portfolio Upgrade Plan (started Dec 22, 2026)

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
- Day 3: Eco-Verda finish Stripe webhooks + order persistence; deploy demo.
- Day 4: nnU-Net gallery + ParkX diagram/screenshots.
- Day 5: Demo GIFs for ai-research-agent and pdf-chat-rag.
- Day 6: vehicle classifier confusion matrix + demo shot; health/demand
  README results tables.
- Ongoing: one small real commit per day minimum to rebuild the
  contribution graph honestly (no bursts).

## Rules
- Everything real: only numbers that exist in repo data/README.
- Portfolio copy must match repo state after each upgrade (update rows
  when features land).
- No em-dashes in portfolio copy.
