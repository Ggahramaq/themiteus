/* eslint-disable @typescript-eslint/no-require-imports */
// Use the same safe Markdown renderer as the DIM Azerbaijani notes.
const fs = require("node:fs");
const path = require("node:path");
const { render } = require("./build-dim-azerbaijani-notes.cjs");
const root = path.resolve(__dirname, "../app/revision-notes/dim/french");
const source = fs.readFileSync(path.join(root, "source/french-morphology.md"), "utf8");
const rendered = { morphology: render(source) };
const target = path.join(root, "notes.json");
if (process.argv.includes("--check")) {
  const current = JSON.parse(fs.readFileSync(target, "utf8"));
  if (current.morphology !== rendered.morphology) throw Error("French notes are out of date. Run npm run pdf:dim-french.");
  console.log("DIM French Markdown rendering verified.");
} else {
  fs.writeFileSync(target, JSON.stringify(rendered, null, 2) + "\n");
  console.log("Rendered the complete French morphology source.");
}
