import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, in the voice of a phone battery at 3%: a deadpan witness
// to its owner's life choices, not a generic low-battery joke.
const line = "I've carried your photos, secrets, and 2 a.m. texts all day. Three percent left, and you're spending me on weather somewhere you're not.";

const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (line.trim().length === 0) throw new Error("line is empty");
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line !== line.trim() || line.includes("  "))
  throw new Error("entry has stray whitespace"); // exact text is what gets judged
if (chars > 200) throw new Error(`line is ${chars} chars, cap is 200`);
if (words > 25) throw new Error(`line is ${words} words, cap is 25`);

// Parent review pass: the voice must name the 3% charge explicitly,
// otherwise the line could be any tired gadget complaining.
if (!/three percent/i.test(line)) throw new Error("line must name the 3% charge");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${chars}/200 chars, ${words}/25 words)`);
