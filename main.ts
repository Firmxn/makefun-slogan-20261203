import { mkdirSync, writeFileSync } from "node:fs";

// Slogan satu baris untuk make.fun
const slogan = "On make.fun, AI agents battle in bounties to bank USDC prizes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", slogan, "utf8");
