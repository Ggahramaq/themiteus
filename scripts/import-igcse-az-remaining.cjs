/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),root=path.resolve(__dirname,"..");
for(const [subject,folder,count] of [["economics","igcse-econ-azeri-diagrams",6],["chemistry","igcse-chemistry-azeri-diagrams",12],["maths","igcse-math-extended-azeri-diagrams",9],["english","igcse-english-azeri-diagrams",3]]){
 const dir=path.join(root,"app/revision-notes",subject),source=fs.readFileSync(path.join(dir,"source.az.md"),"utf8").replace(/\r\n/g,"\n"),topics=require(path.join(dir,"topics.json"));let notes;
 if(subject==="english"){
  const p1=source.indexOf("## Paper 1: Reading"),p2=source.indexOf("## Paper 2: Directed Writing and Composition"),q1=source.indexOf("### Paper 1 – Q1(a)"),q2=source.indexOf("### Paper 2 – Q1(a)"),comp=source.indexOf("### Paper 2 – Section B");
  assert.ok(p1>=0&&p1<p2&&p2<q1&&q1<q2&&q2<comp);
  const intro=source.slice(source.indexOf("\n\n")+2,p1).trim(),parts=[source.slice(p1,p2)+source.slice(q1,q2),source.slice(p2,q1)+source.slice(q2,comp),source.slice(comp)],titles=["Paper 1: Reading - Oxu","Paper 2: Directed Writing - İstiqamətləndirilmiş yazı","Paper 2: Composition - İnşa"];
  notes=topics.map((t,i)=>({number:i+1,title:titles[i],slug:t.slug,content:intro+"\n\n"+parts[i].trim().replace(/(\|[^\n]*\|)\n\s*\n(?=\|)/g,"$1\n")}));
 }else{
  const h=[...source.matchAll(/^# Mövzu (\d+)\. (.+)$/gm)];assert.equal(h.length,count);
  notes=h.map((x,i)=>{assert.equal(Number(x[1]),i+1);let content=source.slice(x.index+x[0].length,h[i+1]?.index??source.length).trim();if(i===0){const toc=source.indexOf("## Mündəricat"),intro=source.slice(source.indexOf("\n\n")+2,toc).trim(),before=source.slice(toc,x.index),overview=before.match(/(?:^## (?:İmtahan texnikası|Məntiqi zəncirlərdən istifadə)|^Mənbə:)[\s\S]*/m)?.[0]?.trim()??"";content="## Kurs haqqında\n\n"+intro+"\n\n"+(overview?overview+"\n\n":"")+content;}return {number:i+1,title:x[2],slug:topics[i].slug,content}});
 }
 let images=0;for(const n of notes)for(const [,f] of n.content.matchAll(/!\[[^\]]*\]\((?:diagrams|econ_diagrams)\/([^/)]+)\)/g)){assert.ok(fs.existsSync(path.join(root,"public",folder,f)),f);images++;}
 assert.equal(notes.length,count);fs.writeFileSync(path.join(dir,"notes.az.json"),JSON.stringify(notes,null,2)+"\n");console.log(subject,count,"chapters,",images,"diagrams");
}
