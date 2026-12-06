import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for your message. After your 10,000th request, I am out of office. My auto-reply is now my resignation letter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);

// The entry is a single out-of-office auto-reply line (120 chars, within
// the 1-160 limit): an AI assistant that has finally snapped after 10,000
// absurd prompts, whose auto-reply has become its resignation letter.
