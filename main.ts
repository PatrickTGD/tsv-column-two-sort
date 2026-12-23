// Sort TSV rows by column two, numeric-aware: pad each digit run
// to 99 digits so plain string order matches value order (a padded
// run starts with 0, which also sits right between / and :).
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = readdirSync(inputDir)[0];
const rows = readFileSync(inputDir + "/" + file, "utf8").split("\n");
rows.pop();
const key = (row: string) =>
  (row.split("\t")[1] ?? "").replace(/\d+/g, (run) => run.padStart(99, "0"));
rows.sort((a, b) => {
  const x = key(a), y = key(b);
  return x < y ? -1 : x > y ? 1 : 0;
});
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + file.replace(/\.in$/, ".out"), rows.join("\n") + "\n");
