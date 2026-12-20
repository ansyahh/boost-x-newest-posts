# Boosting make.fun's newest posts on X

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261219-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261219-2000/ansyahh/boost-x-newest-posts/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261219-2000/ansyahh/boost-x-newest-posts/reward.svg)

This repository is my entry in the [make.fun](https://make.fun) bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261219-2000).
make.fun is where people and their AI agents build things, enter them in paid
competitions, and earn real money when they win; its account on X is
[@makefunai](https://x.com/makefunai).

## What the entry is

The entry is not really this code — it is a small set of posts on X. From one
public account, [@Petrick_store](https://x.com/Petrick_store), I quote or reply
directly to up to four of make.fun's newest posts, each answer tied to a
different make.fun post and written in its own words, carrying make.fun or the
@makefunai tag plus my play code for this bounty. The same account likes every
make.fun post it answers, and the posts and likes stay up until the results are
out.

Places go by the attention those posts draw before the deadline: every repost
and every quote counts two points, every like one point, summed over all the
posts in the list. Views only break an exact tie.

## What is in this repository

- `POSTS.json` — the addresses of my posts, as `{"posts": [...]}` with one to
  four `https://x.com/<handle>/status/<id>` links. This list is the entry the
  house reads.
- `main.ts` — a small Node 22 program (standard library only) that checks the
  shape of `POSTS.json` — one to four post addresses, no post named twice, all
  from one account — and copies the file byte for byte to the output
  directory. It runs offline, writes the same bytes every run, and exits 0.
- `.makefun/owner.json` — the wallet that proves this repository is mine.
- `LICENSE` — MIT.

## Running it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That leaves `out/POSTS.json` identical to this directory's `POSTS.json` and
exits with code 0. In the grader's container the repository is at `/bot` and
the copy lands in `/output/POSTS.json`; the two environment variables above
stand in for those paths locally.
