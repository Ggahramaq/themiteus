/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),root=path.resolve(__dirname,"..");
for(const [subject,count,folder] of [["math",16,"dim-math-azeri-diagrams"],["azerbaijan-language",13,"dim-azerbaijan-azeri-diagrams"],["french",13,"dim-french-azeri-diagrams"]]){
 const dir=path.join(root,"app/revision-notes/dim",subject),source=fs.readFileSync(path.join(dir,"source.full-az.md"),"utf8").replace(/\r\n/g,"\n"),h=[...source.matchAll(/^# Mövzu (\d+)\. (.+)$/gm)];
 assert.equal(h.length,count);const math=subject==="math"?require(path.join(dir,"topics.json")):null;
 const chapters=h.map((x,i)=>{assert.equal(Number(x[1]),i+1);const content=source.slice(x.index+x[0].length,h[i+1]?.index??source.length).trim();for(const [,f] of content.matchAll(/!\[[^\]]*\]\(diagrams\/([^/)]+)\)/g))assert.ok(fs.existsSync(path.join(root,"public",folder,f)),f);return {number:i+1,title:x[2],slug:math?math[i].slug:`az-${i+1}`,content}});
 fs.writeFileSync(path.join(dir,"notes.full-az.json"),JSON.stringify(chapters,null,2)+"\n");console.log(subject,chapters.length);
}
