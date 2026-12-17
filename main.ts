// Two Hours Late, One Perfect Excuse — make.fun entry.
// Writes one short text to the boss after waking up 2 hours late
// to /output/entry.txt (gate: UTF-8, 1-180 chars; brief: under 25 words).
//
// Candidates considered (avoiding traffic/alarm clichés, dream-meetings,
// negotiated alarms, toddlers, and yesterday's tortoise-walking man):
//  A. "Boss, sorry. Woke two hours late sure it was Sunday, made
//      pancakes, then saw 47 messages. Coming now, pancakes in hand,
//      dignity at home."
//      Sunday-confusion panic is instantly relatable; the pancake callback
//      plus the dignity tag is a specific, visual, original detail, and it
//      still reads like a flustered real text to a boss. 24 words.
//  B. "Sorry boss, my cat sat on my chest and legally I couldn't move.
//      She just released me, two hours late. Sprinting in now."
//      Funny, but cat-hostage is a well-worn meme.
//  C. "Sorry, I woke up late, put both contacts in one eye, and spent
//      twenty minutes seeing double. Two hours behind, on my way."
//      Specific, but the lateness maths is muddier and less warm.
// Picked A: clearest two-hours-late scenario, strongest joke structure
// (setup -> 47 messages -> pancake payoff), believable as a real text.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Boss, sorry. Woke two hours late sure it was Sunday, made pancakes, then saw 47 messages. Coming now, pancakes in hand, dignity at home.";

const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 180) {
  throw new Error(`entry length ${line.length} outside gate 1-180`);
}
if (words >= 25) {
  throw new Error(`entry has ${words} words, brief says under 25`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
