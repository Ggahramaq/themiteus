/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const dir = path.resolve(__dirname, "../app/revision-notes/english");
const source = fs.readFileSync(path.join(dir, "source.ru.md"), "utf8").replace(/\r\n/g, "\n");
const topics = require(path.join(dir, "topics.json"));
const paper1 = source.indexOf("## Paper 1: Reading");
const paper2 = source.indexOf("## Paper 2: Directed Writing and Composition");
const questions = source.indexOf("### Paper 1 – Q1(a)");
const directed = source.indexOf("### Paper 2 – Q1(a)");
const composition = source.indexOf("### Paper 2 – Section B");
assert.ok(paper1 >= 0 && paper1 < paper2 && paper2 < questions && questions < directed && directed < composition);
const intro = source.slice(source.indexOf("\n\n") + 2, paper1).trim();
const pieces = [source.slice(paper1,paper2) + source.slice(questions,directed),source.slice(paper2,questions) + source.slice(directed,composition),source.slice(composition)];
const notes = topics.map((topic,i)=>({slug:topic.slug,content:intro+"\n\n"+pieces[i].trim().replace(/(\|[^\n]*\|)\n\s*\n(?=\|)/g,"$1\n")}));
let count=0;
for(const note of notes)for(const [, image] of note.content.matchAll(/!\[[^\]]*\]\(diagrams\/([^/)]+)\)/g)){assert.ok(fs.existsSync(path.resolve(dir,"../../../public/english-diagrams",image)),image);count++;}
assert.equal(count,29);
fs.writeFileSync(path.join(dir,"notes.ru.json"),JSON.stringify(notes,null,2)+"\n");
const labels=["Paper 1: Reading — Чтение","Paper 2: Directed Writing — Направленное письмо","Paper 2: Composition — Сочинение"];
fs.writeFileSync(path.join(dir,"topics.ru.json"),JSON.stringify(topics.map((topic,i)=>({...topic,title:labels[i]})),null,2)+"\n");
console.log("Imported 3 Russian English sections and 29 diagrams.");
