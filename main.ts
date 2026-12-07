import { mkdirSync, writeFileSync } from "node:fs";

// One concrete 2027 scene: a rationed medicine, a dawn queue, a sign
// quoting what people actually say — the chaos you can photograph.
const line =
  "In 2027 the pharmacy rations insulin to one vial a month, and the queue forms at 4 a.m. — the sign says 'bring a chair.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
