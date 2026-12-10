import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty boost-x-daily-20261209-2000.
// The program takes the entry's post list, POSTS.json, and reproduces it
// byte-for-byte in the output directory. It does no network access, reads
// no clock, and touches no file outside the repository, so running it twice
// on the same input always produces the same output bytes.
function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const sourcePath = join(botDir, "POSTS.json");
  if (!existsSync(sourcePath)) {
    throw new Error(`POSTS.json not found in ${botDir}`);
  }
  const payload = readFileSync(sourcePath);
  const parsed = JSON.parse(payload.toString("utf-8"));
  if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
    throw new Error("POSTS.json must list at least one post under posts");
  }
  // Every entry is an X post address from the same account, @fanyang1256563.
  // Anything that is not such an address is a mistake in the list, not a
  // post, so refuse it here instead of copying it onward silently.
  for (const post of parsed.posts) {
    if (typeof post !== "string" || !post.startsWith("https://x.com/fanyang1256563/status/")) {
      throw new Error(`unexpected post address in POSTS.json: ${String(post)}`);
    }
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), payload);
}

main();
