import assert from "node:assert/strict";
import {
  filterByDifficulty,
  nextStreak,
  parseDifficulty,
  scoreCorrect,
} from "./difficulty.ts";
import { pickN, shuffle } from "./shuffle.ts";

const items = [
  { id: 1, difficulty: "easy" },
  { id: 2, difficulty: "medium" },
  { id: 3, difficulty: "hard" },
  { id: 4, difficulty: "insane" },
  { id: 5, difficulty: "hard" },
  { id: 6, difficulty: "easy" },
];

assert.deepEqual(
  filterByDifficulty(items, "easy").map((i) => i.id),
  [1, 6],
);
assert.deepEqual(
  filterByDifficulty(items, "hard").map((i) => i.id),
  [3, 5],
);
assert.equal(parseDifficulty("insane"), "insane");
assert.equal(parseDifficulty("nope"), "medium");

assert.equal(scoreCorrect("easy", 4), 5);
assert.equal(scoreCorrect("medium", 1), 10);
assert.equal(scoreCorrect("hard", 3), 19);
assert.equal(scoreCorrect("insane", 8), 30);

assert.equal(nextStreak(4, true), 5);
assert.equal(nextStreak(4, false), 0);

const s = shuffle([1, 2, 3, 4, 5]);
assert.equal(s.length, 5);
assert.equal(new Set(s).size, 5);
assert.equal(pickN([1, 2, 3], 2).length, 2);
assert.equal(pickN([1], 9).length, 1);

console.log("difficulty.check ok");
