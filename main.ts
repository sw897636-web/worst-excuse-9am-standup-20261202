import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "I started a wash at 8:58, and I've spent the last ten minutes wedging towels under it so it stops walking across the kitchen.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
