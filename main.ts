import { mkdirSync, writeFileSync } from "node:fs";

const slogan = "make.fun: build it, beat them, bank the USDC.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan + "\n", "utf8");
