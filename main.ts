// make.fun entry — "Bitcoin Next Friday: One Number, One Reason"
// (competition u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c,
//  house template judged-artifact, harness program/v1)
//
// The program writes exactly one line to /output/entry.txt: one exact
// Bitcoin USD price for next Friday (Dec 18) and the single concrete
// reason behind it — a dated macro catalyst, the Bank of Japan's
// expected 25bp hike that day tightening yen-carry funding.
//
// Node 22, standard library only, no network, no randomness, no clock:
// two runs produce byte-identical output.
//
// The grader runs this as `node /bot/main.ts` (node 22) with
// MAKEFUN_OUTPUT_DIR=/output and a read-only /bot. The output directory is
// therefore read from MAKEFUN_OUTPUT_DIR, falling back to /output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. 149 characters, one line, no trailing newline in the file.
const LINE: string =
  "Bitcoin next Friday, Dec 18: $43,850, because the Bank of Japan's expected 25bp hike that day tightens yen-carry funding and forces longs to de-risk.";

// `||` rather than `??`: an empty MAKEFUN_OUTPUT_DIR (set but blank) must
// also fall back to the default, otherwise mkdirSync("") would crash.
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile: string = join(outDir, "entry.txt");

// Gate, enforced before anything is written: the sealed scorer requires
// /output/entry.txt to be UTF-8 text of 1 to 160 characters, not only
// whitespace, and a single line.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-160 non-blank characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the line, so no reader can
// mistake it for a second (empty) line.
writeFileSync(outFile, LINE, "utf8");
// The grader reads /output as another user: the file must be world-readable.
chmodSync(outFile, 0o644);
