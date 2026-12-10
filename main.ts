import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const bytes = readFileSync(join(botDir, "POSTS.json"));
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), bytes);
