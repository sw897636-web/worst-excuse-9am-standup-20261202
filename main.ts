import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "I started a wash at 8:58 and then sat on the machine to keep it still, and it has been taking me around the kitchen ever since.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
