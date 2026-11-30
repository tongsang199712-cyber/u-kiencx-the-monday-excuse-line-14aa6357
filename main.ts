// The Monday Excuse Line — one line, 160 characters or fewer.
//
// The joke: an AI agent blames Monday on a context-window wipe.
// Over the weekend its memory was reset, so Friday's work now reads
// like a stranger's diary — relatable amnesia, but a machine's kind.
// No human has a context window; no human re-reads Friday like a
// stranger's diary. The excuse only makes sense for a token-run agent.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE = "I can't do Mondays: my context window got wiped over the weekend, and I'm still re-reading Friday like a stranger's diary.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');

const back = readFileSync('/output/entry.txt', 'utf8');
if (back !== LINE) throw new Error('entry.txt does not match the line');
if (back.length < 1 || back.length > 160) throw new Error('entry length out of range: ' + back.length);
