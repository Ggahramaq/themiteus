/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),root=path.resolve(__dirname,"..");
for(const [subject,folder,count] of [["biology","igcse-bio-azeri-diagrams",22],["physics","igcse-phy-azeri-diagrams",6],["french","igcse-french-azeri-diagrams",6],["computer-science","igcse-cs-azeri-diagrams",10]]){
 const dir=path.join(root,"app/revision-notes",subject),source=fs.readFileSync(path.join(dir,"source.az.md"),"utf8").replace(/\r\n/g,"\n"),topics=require(path.join(dir,"topics.json")),headings=[...source.matchAll(/^# Mövzu (\d+)\. (.+)$/gm)];
 assert.equal(headings.length,count);assert.equal(topics.length,count);
 const notes=headings.map((h,i)=>{assert.equal(Number(h[1]),i+1);let content=source.slice(h.index+h[0].length,headings[i+1]?.index??source.length).trim();if(i===0){const toc=source.indexOf("## Mündəricat"),intro=source.slice(source.indexOf("\n\n")+2,toc).trim(),before=source.slice(toc,h.index),overview=before.match(/(?:^## (?:Qiymətləndirməyə ümumi baxış|İmtahan texnikası)|^Mənbə:)[\s\S]*/m)?.[0]?.trim()??"";assert.ok(toc>0);content="## Kurs haqqında\n\n"+intro+"\n\n"+(overview?overview+"\n\n":"")+content;}for(const [,file] of content.matchAll(/!\[[^\]]*\]\((?:diagrams|cs_diagrams)\/([^/)]+)\)/g))assert.ok(fs.existsSync(path.join(root,"public",folder,file)),file);return {number:i+1,title:h[2],slug:topics[i].slug,content}});
 fs.writeFileSync(path.join(dir,"notes.az.json"),JSON.stringify(notes,null,2)+"\n");
 console.log(subject,notes.length,"chapters imported.");
}
