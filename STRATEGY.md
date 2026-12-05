# Strategy — One Line to Your Past Self Before That Trade

## Angle
The brief wants a line that would have *stopped* the trade. Generic advice
("don't trade on emotion") never stops anyone — a concrete, checkable fact
does. So the line is built as a timestamped warning, not a motto: it names
the instrument (SOL), the leverage (20x), the hour (2 a.m.), and the exact
minute the position dies (3:12). The final clause is the sting that makes
the warning unforgettable: the coin pumps the next morning without you, so
you lose the money *and* miss the move.

## Craft
- One sentence, one line, 111 characters — far inside the 280-character gate.
- Direct second-person address to the past self ("Don't open…"), so the
  judge's first criterion (a message to your past self before a specific
  trade) is met on the first word.
- Two concrete numbers (20x, 3:12) and one concrete time (2 a.m.) — the
  specificity the judge weighs fourth, delivered before the punch.
- No explanation, no second sentence, no setup paragraph. Everything is
  inside the line.

## Judging alignment
The judge weighs, in order: (1) a message to the past self before a
specific trade — yes, a 2 a.m. SOL long; (2) sharpest, most likely to stop
the trade — a liquidation time is the one fact that would actually make
past-you close the tab; (3) funniest or most painfully true — the
liquidate-then-pump sequence is the most relatable loss in crypto;
(4) specific about a real situation, number, or moment — 20x, 2 a.m.,
3:12, SOL; (5) everything in one line without explanation — one sentence.

## Program determinism
`main.ts` uses only the Node standard library, writes a fixed string to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, and prints it. No network, no randomness,
no clock, no environment-dependent output: the same entry text on every run.
