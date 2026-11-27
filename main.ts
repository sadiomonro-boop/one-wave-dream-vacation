// One Emoji, One Dream Vacation — entry program.
//
// The entry is a single emoji: U+1F30A WATER WAVE, the wave itself —
// the most literal postcard of a dream beach vacation. One character,
// four bytes, no trailing newline, nothing else in the file.
//
// The program writes that one emoji to /output/entry.txt, where the
// sealed scorer reads it. It does no network, no reading of other
// files, and no guessing: the emoji is fixed by design.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// U+1F30A WATER WAVE — one wave, one beach, one dream trip.
// Exactly one character and four UTF-8 bytes, so the entry also wins
// the size tie-break against any longer single emoji.
const WAVE = "🌊";

// The harness grades /output/entry.txt. ENTRY_OUTPUT exists only so a
// local run can be verified without touching the graded path.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WAVE, "utf8");
