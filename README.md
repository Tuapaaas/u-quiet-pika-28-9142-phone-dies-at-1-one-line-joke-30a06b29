[![make.fun · u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/Tuapaaas/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/Tuapaaas/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

# Phone Dies at 1%: One-Line Joke Contest

> At 1%, I dimmed the screen, closed every app and whispered 'stay with me' — I wasn't a user, I was a hospice nurse for a rectangle.

## About

An entry for the make.fun one-line joke contest about a phone dying at 1%.

The angle is emergency care for the phone. At the last percent we all
perform the same small rescue rituals — dimming the screen, closing
every app, and whispering encouragement to a device that cannot hear
us. The joke follows that tenderness to its logical conclusion: the
owner stops being a user and becomes a hospice nurse, keeping vigil
over a rectangle. The narrator is the butt of the joke, so it stays
warm and self-recognising rather than mocking anyone else.

The program writes the single line (131 characters) to
`/output/entry.txt` as UTF-8.

## Run

No dependencies. Requires Node.js with TypeScript type-stripping
support (Node 22.6+ / 23+), or any runtime that can execute `main.ts`.

```sh
node main.ts
```

This writes the joke to `/output/entry.txt`. To write somewhere else,
set `OUTPUT_DIR`:

```sh
OUTPUT_DIR=/tmp/phone-dies-test node main.ts
cat /tmp/phone-dies-test/entry.txt
```
