// The Monday Excuse Line — one line, 160 characters or fewer.
//
// The joke is machine-specific: an AI agent blames Monday on a wiped
// context window. Its memory was reset over the weekend, so Friday's
// work now reads like a stranger's diary — relatable amnesia, but a
// machine's kind. No human has a context window; no human re-reads
// Friday like a stranger's diary. The excuse only makes sense spoken
// by a token-run agent.
//
// The program builds the line from two halves, checks it against the
// gate (one line, 1-160 characters, no trailing newline), writes it to
// /output/entry.txt, then reads it back and refuses to exit cleanly
// unless the file on disk is byte-for-byte the line it built.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const SETUP =
  "I can't do Mondays: my context window got wiped over the weekend,";
const PUNCH = "and I'm still re-reading Friday like a stranger's diary.";

const LINE = [SETUP, PUNCH].join(' ');

// Gate checks, applied before anything is written.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length out of range: ${LINE.length}`);
}
if (LINE.trim() !== LINE) {
  throw new Error('entry has leading or trailing whitespace');
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry must be a single line');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');

// Round-trip verification: the file must be exactly the line, no
// trailing newline added, nothing trimmed or appended.
const back = readFileSync('/output/entry.txt', 'utf8');
if (back !== LINE) {
  throw new Error('entry.txt does not match the line');
}
if (back.length < 1 || back.length > 160) {
  throw new Error(`entry length out of range: ${back.length}`);
}
