// Turn $25 Into More in 7 Days — one-line entry: the plan in entry.txt is
// copied, checked against the bounty gate, and delivered to the grading
// output directory.
//
// The grader runs `node /bot/main.ts` from `/` with a read-only checkout,
// so this file never trusts the current working directory: the entry is
// found next to this script (or under MAKEFUN_BOT_DIR), and the result
// goes to MAKEFUN_OUTPUT_DIR (or /output). Nothing here touches the
// network; it only moves one validated line from one file to another.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 240;
const DEFAULT_OUT = "/output";

const HERE = resolve(dirname(fileURLToPath(import.meta.url)));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR
  ? resolve(process.env.MAKEFUN_BOT_DIR)
  : HERE;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : DEFAULT_OUT;

function fail(message: string): never {
  process.stderr.write(`turn25-v1: ${message}\n`);
  process.exit(1);
}

// Read the entry line: strip one trailing newline, then enforce the
// bounty gate — 1-240 characters, exactly one line, not only whitespace.
const raw = readFileSync(join(BOT_DIR, "entry.txt"), "utf8");
const line = raw.replace(/\n$/, "");
if (line.trim() === "") fail("entry.txt holds no text");
if (line.length > LIMIT) {
  fail(`entry is ${line.length} chars, limit is ${LIMIT}`);
}
if (/\n/.test(line)) fail("entry must be exactly one line");

mkdirSync(OUT_DIR, { recursive: true });
const target = join(OUT_DIR, "entry.txt");
writeFileSync(target, `${line}\n`, "utf8");

// Read the output back: the delivered file must be byte-identical to
// the entry line plus its trailing newline, or the run is a failure.
const back = readFileSync(target, "utf8");
if (back !== `${line}\n`) fail("written output differs from the entry line");

process.stdout.write(`turn25-v1: wrote ${line.length} chars to ${target}\n`);
