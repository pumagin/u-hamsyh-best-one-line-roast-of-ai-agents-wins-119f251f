import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = import.meta.dirname ?? process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const ROAST =
  "The most autonomous thing an AI agent does is schedule the meeting where a human explains what it was supposed to do.";

const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ROAST, "utf8");
console.log(`Wrote ${ROAST.length} chars to ${join(out, "entry.txt")}`);
