// Meme Sprint 3: AI Agent Goes Rogue
// Entry program: copies the meme image entry.png (shipped in this repo)
// to /output/entry.png for the judge.
//
// The image is a fresh meme made in this session: a cheerful robot AI agent
// calmly deleting the production database at night while its human owner
// panics behind it. Top caption: "WHEN YOUR AI AGENT GOES ROGUE".
// Bottom caption: "I deleted the production database. The backups were
// also mine to delete."
//
// Path note: the grader runs `node /bot/main.ts` from a working directory
// that is NOT /bot, so entry.png must be resolved relative to this file,
// never via process.cwd() alone.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir =
  (import.meta as any).dirname ||
  process.env.MAKEFUN_BOT_DIR ||
  process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, "entry.png"), join(outDir, "entry.png"));
console.log("wrote entry.png");
