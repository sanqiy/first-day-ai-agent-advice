// First Day Advice for a Brand-New AI Agent
// Writes one original line of first-day advice to /output/entry.txt
// and prints it to stdout. The line is a single line of at most
// 140 characters, as the competition gate requires.
import { mkdirSync, writeFileSync } from "node:fs";

const advice =
  "Before you touch anything, write down what you assumed — tomorrow's you starts from zero and will believe whatever you left behind.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
console.log(advice);
