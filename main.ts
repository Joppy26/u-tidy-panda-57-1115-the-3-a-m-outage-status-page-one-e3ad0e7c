// The 3 A.M. Outage Status Page: One Calm Line
//
// Craft notes:
// Drafts considered:
// 1. "We're down, we're awake, and coffee is doing triage with us; your data
//    is safe, updates every 15 minutes, no need to refresh like it's a slot
//    machine." (150 chars, over the limit, and the joke crowds out the calm.)
// 2. "Yes, it's down; no, your data isn't lost; we're awake, fixing it, and
//    will update every 15 minutes until the only thing asleep is the pager."
//    (140 chars, sharp, but the pager line speaks to engineers more than
//    to the nervous customer reading the page.)
// 3. "The site is napping against its will; we're awake, your data is safe,
//    and we'll post updates every 15 minutes until it rejoins the living."
//    (138 chars, a real smile, but it never plainly says we are fixing it.)
// 4. "Down, not gone: we're awake and fixing it, your data is safe, updates
//    land every 15 minutes, and refreshing will not make us type faster."
//    (137 chars, the strongest base: honest, reassuring, one dry joke.)
//
// Revision of draft 4, once: anchored it to 3am so it belongs to this exact
// page, tightened "updates land every" to "updates every", and contracted
// "will not" to "won't" so the closing joke lands in one breath. The line
// answers the customer's three fears in order (is it gone, is my data safe,
// when will I hear more) and gives the tired engineer a wry nod at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Second revision: the first line was calm but never apologised, and at
// 3am calm without a sorry can read as glib. Adding ", sorry" costs seven
// characters, funded by dropping the "and" before the refreshing clause.
// Swapping "make us" for "help us" keeps the dry joke but stops it sounding
// like the reader is being blamed for refreshing a page we broke.
const entry =
  "Down at 3am, not gone, sorry: we're awake and fixing it, your data is safe, updates every 15 minutes, refreshing won't help us type faster.";

if (entry.trim().length === 0 || entry.length > 140) {
  throw new Error(`entry must be 1 to 140 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outPath}`);
