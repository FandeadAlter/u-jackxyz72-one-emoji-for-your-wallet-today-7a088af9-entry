import { mkdirSync, writeFileSync } from "node:fs";

const entry = "🫠";

if ([...entry].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
