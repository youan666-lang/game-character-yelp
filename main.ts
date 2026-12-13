// Your Game Character's One-Line Yelp Review of How You Play.
// One line, at most 199 characters: a game character reviews its player.
// The program writes the line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "★☆☆☆☆ He hoards 99 potions, dies holding every one, then respawns and calls it saving them for the boss. I am the boss fight now.";

function countChars(text: string): number {
  return [...text].length;
}

// Judge brief: star-rating energy, one concrete player habit (hoarding
// potions, respawning), the character's own voice, and a closing joke.
function isReview(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 199) return false;
  if (text.trim() !== text || text.includes("\n")) return false;
  if (!text.startsWith("★☆☆☆☆")) return false; // one-star energy up front
  if (!/99 potions/.test(text)) return false; // the concrete habit
  if (!/respawns/.test(text)) return false;
  if (!/boss fight now\.$/.test(text)) return false; // the punchline lands last
  if ((text.match(/★/g) || []).length !== 1) return false; // exactly one filled star
  return true;
}

function main(): void {
  if (!isReview(line)) {
    throw new Error(
      `review must be 1-199 characters on one line, got ${countChars(line)} chars: ${JSON.stringify(line)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
