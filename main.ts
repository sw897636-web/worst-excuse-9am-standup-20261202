import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "My washing machine hit its spin cycle at 8:58 and I spent standup holding the door shut so it didn't walk across the kitchen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
