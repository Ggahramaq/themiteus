/* eslint-disable @typescript-eslint/no-require-imports */
/* One-time adaptation of the existing Physics booklet generator. */
const fs = require("node:fs");
let source = fs.readFileSync("scripts/generate-physics-pdfs.cjs", "utf8");
source = source.replaceAll("PHYSICS", "COMPUTER_SCIENCE")
  .replaceAll("Physics", "Computer Science")
  .replaceAll("physics", "computer-science");
fs.writeFileSync("scripts/generate-computer-science-pdfs.cjs", source);
