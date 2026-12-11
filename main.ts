// Phone Dies at 1%: One-Line Joke Contest
//
// Construction notes:
// The opening piles up three small, recognisable rescue rituals that
// almost everyone performs at the last percent: dimming the screen,
// closing apps, and talking to the phone as if it can hear us.
// The whispered "stay with me" borrows the language of an emergency
// room, which quietly reframes the owner from a frustrated user into
// a caregiver. The closing image lands the turn: all that tenderness
// is being lavished on a rectangle, which is affectionate rather
// than mocking because the narrator is the butt of the joke.
// One breath, one scene, no setup beyond the battery percentage:
// the dash is the pivot, and "rectangle" deflates the drama gently.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 1%, I dimmed the screen, closed every app and whispered 'stay with me' — I wasn't a user, I was a hospice nurse for a rectangle.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(`Wrote ${[...line].length} characters to entry.txt`);
