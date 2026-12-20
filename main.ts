// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261219-2000). The real entry is the set of X posts named
// in POSTS.json; this program only has to hand that list over unchanged.
//
// It reads POSTS.json from the repository directory, checks the shape the
// bounty asks for ({"posts": [...]} with 1 to 4 post addresses), and writes
// the file's exact bytes to the output directory as POSTS.json. Nothing it
// writes is scored, so it stays small, offline and deterministic: same input,
// same output bytes, exit code 0.
//
// The grader runs it in a container where the repository sits at /bot and the
// output goes to /output. Locally those two places can be pointed elsewhere:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One post address: https://x.com/<handle>/status/<id>, digits only for the
// id. twitter.com is the same address in its older spelling, and X also
// hands out the /i/web/status/<id> form, which names no handle. The two
// capture groups give back the handle (when present) and the post id, so the
// checks below can insist the whole list comes from one account and names no
// post twice.
const POST_ADDRESS =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:([A-Za-z0-9_]+)\/status|i\/web\/status)\/([0-9]+)(?:[?#].*)?$/;

function fail(reason: string): never {
  console.error(`POSTS.json is not usable: ${reason}`);
  process.exit(1);
}

const sourcePath = join(repoDir, 'POSTS.json');
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`cannot read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('top level must be an object like {"posts": [...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('the "posts" field must be a list of post addresses');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 post addresses, found ${posts.length}`);
}
const seenIds = new Set<string>();
let handle: string | undefined;
for (const post of posts) {
  const match = typeof post === 'string' ? POST_ADDRESS.exec(post) : null;
  if (match === null) {
    fail(`not a post address: ${JSON.stringify(post)}`);
  }
  const [, postHandle, postId] = match;
  if (seenIds.has(postId)) {
    fail(`post ${postId} is named more than once`);
  }
  seenIds.add(postId);
  // Every post of the entry comes from one X account. The /i/web/ form
  // carries no handle, so it neither sets nor breaks that account.
  if (postHandle !== undefined) {
    const lowered = postHandle.toLowerCase();
    if (handle === undefined) {
      handle = lowered;
    } else if (handle !== lowered) {
      fail(`posts come from more than one account: @${handle} and @${lowered}`);
    }
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
