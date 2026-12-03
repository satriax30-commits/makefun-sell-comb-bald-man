// Sell a Comb to a Bald Man in One Line
// program/v1 entry: writes a single sales line (1-199 chars) to
// /output/entry.txt (or to the path given as the first CLI argument).
// The entry line is exactly 192 characters (gate allows 1-199) and is
// written with no trailing newline, so the file bytes are the line itself.
// Deterministic: no clock, no randomness, no network, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Mr. Harun, this walnut comb costs nine dollars and has forty-one teeth for a head with none, so comb your eyebrows, your beard, and your cat at six every morning — the cat already bought hers.";

const outPath = process.argv[2] ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
