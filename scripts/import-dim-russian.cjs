/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require("node:fs"), path=require("node:path"), assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
for(const [subject,pattern,folder,count] of [["math",/^# Тема (\d+)\. (.+)$/gm,"dim-math-new-diagrams",16],["azerbaijan-language",/^# Mövzu (\d+)\. (.+)$/gm,"dim-azerbaijan-russian-diagrams",13]]) {
  const dir=path.join(root,"app/revision-notes/dim",subject), source=fs.readFileSync(path.join(dir,"source.ru.md"),"utf8").replace(/\r\n/g,"\n"), headings=[...source.matchAll(pattern)];
  assert.equal(headings.length,count);
  const original=subject==="math"?require(path.join(dir,"topics.json")):null;
  const chapters=headings.map((h,i)=>{
    assert.equal(Number(h[1]),i+1);
    const content=source.slice(h.index+h[0].length,headings[i+1]?.index??source.length).trim();
    for(const [,file] of content.matchAll(/!\[[^\]]*\]\(diagrams\/([^/)]+)\)/g))assert.ok(fs.existsSync(path.join(root,"public",folder,file)),file);
    return {number:i+1,title:h[2],slug:original?original[i].slug:`ru-${i+1}`,content};
  });
  fs.writeFileSync(path.join(dir,"notes.ru.json"),JSON.stringify(chapters,null,2)+"\n");
  console.log(subject,chapters.length,"chapters imported.");
}
