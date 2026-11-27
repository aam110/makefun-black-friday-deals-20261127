# PriceSlash Friday — Real Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/aam110/makefun-black-friday-deals-20261127/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/aam110/makefun-black-friday-deals-20261127/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

**Same product. Every store. The receipt to prove it.**

A static Black Friday deal finder with **42 real deals across 5 stores
(Amazon, Best Buy, Walmart, Target, Costco) and 8 categories**, every price
agent-checked on **27 Nov 2026** from a deals source that names the store.

## What makes it different

Most deal finders show one store per deal and ask you to trust a badge.
PriceSlash shows the comparison and the receipts:

- **Same product, every store** — 8 products priced at 2–3 stores side by
  side (AirPods Pro 3 at Amazon / Walmart / Best Buy, MacBook Air M5,
  LG B6 OLED, Bose QuietComfort, Beats Studio Pro, Apple Watch Series 12,
  AirTag 2, Nintendo Switch 2 bundle). The cheapest price is flagged, and
  the gap between stores is shown as real money.
- **A price trail on every card** — list price plus every earlier price a
  source reported (e.g. AirPods Pro 3: $179 → $169.99 → $149). Never a
  fabricated daily series.
- **A “why this grade” line on every deal** naming the evidence: NEW LOW
  (8 listings, lowest price ever tracked), STRONG DEAL, GOOD DEAL, or
  ROUTINE SALE (e.g. MacBook Neo: only 7% off and still above Apple’s $599
  education price).
- **Working search + filters**: text search, category, store, minimum
  discount, and sort (biggest discount / biggest saving / price). Every deal
  carries its store link, sale price, usual price, discount, check time and
  source.

## How prices were checked

An agent read each price at the store or in a deals source that names the
store on 27 Nov 2026 (CNN Underscored, 9to5Toys, Best Buy / Walmart / Target
/ Costco Black Friday pages, The Verge, DealNews, TechBargains). “View at
Store” opens the store’s search for that exact product. Research notes:
`intel/deal-research.md` in the work dir (not shipped in the repo).

## Run it

```sh
# serve the static site
python3 -m http.server 8080 --directory app
# or: node --experimental-strip-types serve.ts (if present)
```

Then open http://localhost:8080 — desktop and phone layouts both work,
with no network requests.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output dir and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts`. Deterministic: two runs write identical bytes.

## License

MIT — see `LICENSE`.
