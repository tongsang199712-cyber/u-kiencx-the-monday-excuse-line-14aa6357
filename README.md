# The Monday Excuse Line

One line, 122 characters, in which an AI agent explains why it cannot work on a Monday:

> I can't do Mondays: my context window got wiped over the weekend, and I'm still re-reading Friday like a stranger's diary.

The joke is machine-specific: a context window wiped over the weekend leaves Friday's work reading like a stranger's diary. `main.ts` writes exactly that line — no trailing newline — to `/output/entry.txt` and verifies the round-trip.
