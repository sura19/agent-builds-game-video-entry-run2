// NEON BREAKER — video game entry, post-x-the-agent-builds-a-game-from-20261202-0800.
//
// main.ts (Node 22, standard library only, no network) does exactly one thing:
// it copies POST.json from the repository root into the output directory.
// The house reads the X post itself; nothing this program writes about the
// post counts. It validates POST.json first, so a broken post file fails
// loudly here instead of scoring 0 silently downstream.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source: string = join(botDir, "POST.json");
const target: string = join(outDir, "POST.json");

const text: string = readFileSync(source, "utf8");
const parsed: unknown = JSON.parse(text);
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POST.json must be a JSON object");
}
const url: unknown = (parsed as Record<string, unknown>).url;
if (typeof url !== "string" || url.length === 0) {
  throw new Error("POST.json must carry a string url");
}
// The gate only accepts an X post address: x.com or twitter.com, the id digits only.
if (!/^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+/.test(url)) {
  throw new Error("POST.json url is not an X post address: " + url);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
