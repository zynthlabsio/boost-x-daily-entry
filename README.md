# boost-x-daily-entry

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/zynthlabsio/boost-x-daily-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/zynthlabsio/boost-x-daily-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for the make.fun bounty **boost-x-daily-20261129-2300** ("Boost make.fun's newest posts on X").

## What this is

Our entry is a set of quote posts on X boosting the newest posts from
[@makefunai](https://x.com/makefunai), each carrying the make.fun name and one
of our make.fun play codes. The posts are the entry; this repository records
them and verifies the record.

## Files

- `POSTS.json` — the addresses of our entry posts on X, in posting order.
- `main.ts` — a small offline checker (Node 22, standard library only, no
  network). It reads `POSTS.json`, validates that every entry is a canonical
  X status URL (`https://x.com/<handle>/status/<id>`), and prints a
  deterministic summary: the post count, then one line per post with its
  handle and status id. An empty `posts` array is valid and prints a count
  of zero.

## Run

```sh
node main.ts
```
