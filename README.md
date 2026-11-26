# makefun-household-budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Kiowayyy2109/makefun-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Kiowayyy2109/makefun-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Keluarga Wijaya — a household budget site built on one real month.** The Wijaya family of Jakarta (two parents, two kids) plans November 2026 in Indonesian rupiah: Rp 12.500.000 of income, ten spending envelopes, a 26-entry ledger, and the bills that close the month. Every figure on the site is computed from the same ledger, so the overview, the planner and the bills can never disagree — and the site is fully interactive: add a transaction and every total moves; mark a bill paid and the lists reshuffle.

## Look around

```sh
node serve.ts   # then open http://localhost:8080
```

- **Overview** (`#/`) — income, spending, what's left and what's saved; top-five category bars; six months of cash flow; the next bills due.
- **Transactions** (`#/transactions`) — the full November ledger, with a working add-a-transaction form.
- **Planner** (`#/planner`) — all ten envelopes, budget vs. actual, with the family's own rule for covering the one envelope that ran over (groceries, after the rice stock-up).
- **Bills** (`#/bills`) — due dates with mark-paid toggles; what's left this month covers them all.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # copies app/ + screenshots/, writes dossier.json
```

The site is plain static files under `app/` — no build step, no network requests, and a phone layout at 390 px. Screenshots are real renders of the site's own routes (`shots.json`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=CHRW-KCFF&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
