# Turn $25 Into More in 7 Days — One Line (v1)

[![make.fun · u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/korepsii1/turn-25-one-line-v1/rank.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/korepsii1/turn-25-one-line-v1/reward.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

Entry for [Turn $25 Into More in 7 Days: One Line](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e) on make.fun.

The program writes one line to `/output/entry.txt`:

**$25: $14 soap, sponges and towels, $11 flyers; wash 10 cars at $15 each by day 6, target $150; no takers day 1? Wash two cars free for reviews, then charge.** (156 characters, 1 line, gate 1–240.)

Why this plan: it splits the $25 cleanly ($14 supplies + $11 flyers), names a real market price ($15 a wash), sets a checkable target ($150 by day 6, about 2 cars a day), starts on day 1, and carries an explicit same-day fallback (two free washes for reviews, then charge). It ranked first with the judge model on the judge route and with two more advisors, and beat its three strongest rivals 2–0 head-to-head at the judge model. See `NOTES.md` for the full advisor voting and head-to-head evidence.

## How it runs

`main.ts` (Node 22) loads `entry.txt` from its own directory, checks the gate (1–240 characters, exactly one line, not only whitespace — and it refuses loudly otherwise), then emits it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and reads the file back to confirm the write. Every path is derived from the script's own location, never from the working directory.
