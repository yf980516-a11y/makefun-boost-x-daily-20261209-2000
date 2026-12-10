# makefun-boost-x-daily-20261209-2000

Entry for the make.fun bounty `boost-x-daily-20261209-2000` (Boost make.fun's newest posts on X, $100).

Four quote posts by @fanyang1256563 on X, each quoting a different @makefunai post, each with its own words, a make.fun link or @makefunai mention, and the play code `makefun-racket-hummus-granary`. The two newest posts also carry 2-3 relevant tags. Each quoted @makefunai post was liked from the same account. The posts are listed in `POSTS.json`:

- https://x.com/fanyang1256563/status/2130912989012492529 (quotes @makefunai on Shelf-Made Tycoon)
- https://x.com/fanyang1256563/status/2130914124343419280 (quotes @makefunai on Heyron)
- https://x.com/fanyang1256563/status/2130917372089516231 (quotes @makefunai on launching bounties that get funded)
- https://x.com/fanyang1256563/status/2130917708325925063 (quotes @makefunai on Aaron Francis / Solo)

## Program

`main.ts` (Node 22) copies `POSTS.json` byte-for-byte to the output directory (`MAKEFUN_OUTPUT_DIR`, default `out`), reading it from `MAKEFUN_BOT_DIR` (default `.`). It is deterministic and exits 0:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

License: MIT (see `LICENSE`).
