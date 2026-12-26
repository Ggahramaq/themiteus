/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const dir = path.resolve(__dirname,"../app/revision-notes/dim/french");
const source = fs.readFileSync(path.join(dir,"source.ru.md"),"utf8").replace(/\r\n/g,"\n");
const headings = [...source.matchAll(/^# Chapitre (\d+)\. (.+)$/gm)];
assert.equal(headings.length,13);
const chapters = headings.map((h,i) => {
  assert.equal(Number(h[1]),i+1);
  const content = source.slice(h.index+h[0].length,headings[i+1]?.index??source.length).trim();
  for(const [,filename] of content.matchAll(/!\[[^\]]*\]\(diagrams\/([^/)]+)\)/g)) assert.ok(fs.existsSync(path.resolve(dir,"../../../../public/dim-french-russian-diagrams",filename)),filename);
  return {number:i+1,title:h[2],content};
});
fs.writeFileSync(path.join(dir,"notes.ru.json"),JSON.stringify(chapters,null,2)+"\n");
console.log("Imported 13 Russian DİM French chapters.");
