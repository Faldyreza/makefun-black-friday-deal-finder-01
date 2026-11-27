# makefun-black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Faldyreza/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Faldyreza/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**BARGAIN RADAR** — a real Black Friday deal finder. 34 Black Friday / Cyber Monday deals, each checked at its store on 28 Nov 2026: product, store, store link, sale price, usual price, discount recomputed from both prices, check time, source, and an honest verdict (TRUE LOW / STRONG PRICE / ROUTINE SALE) with one line of evidence. Search, filters by category / store / discount / verdict, and sorting all work live, on desktop and on a phone. No network requests at run time — the deals are data in `app/data.js`.

## Run it

Serve `app/` with any static server, then open it in a browser:

```sh
python3 -m http.server --directory app 8080
```

Build the hand-in output (copies `app/` + `screenshots/` and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=rvk09evk&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
