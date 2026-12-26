/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs"), path = require("node:path"), os = require("node:os"), ts = require("typescript"), React = require("react");
const { renderToStaticMarkup } = require("react-dom/server"), { spawnSync } = require("node:child_process"), { pathToFileURL } = require("node:url");
const root = path.resolve(__dirname, ".."), dir = path.join(root, "app/revision-notes/physics");
const topics = require(path.join(dir, "topics.ru.json")), notes = require(path.join(dir, "notes.ru.json"));
require.extensions[".tsx"] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), {compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText, filename);
const { NotesContent } = require(path.join(root, "app/revision-notes/physics/notes-content.ru.tsx"));
const css = ["scripts/economics-pdf.css", "app/revision-notes/physics/physics.css", "app/revision-notes/biology/biology.css", "app/revision-notes/physics/physics-diagrams.css"].map(f=>fs.readFileSync(path.join(root,f),"utf8")).join("\n").replace("IGCSE ECONOMICS", "IGCSE PHYSICS") + ".physics-supplied-diagram img{max-width:100%;max-height:150mm;width:auto;height:auto;object-fit:contain}.physics-supplied-diagram{max-width:100%;break-inside:avoid}";
const esc = s => s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const logo = fs.readFileSync(path.join(root,"public/assets/themiteus-prep-logo-dark.png")).toString("base64");
function article(topic,note) {
  if (topic.slug !== note.slug) throw Error("Topic mismatch");
  return `<section class="topic"><header class="article-header"><p class="eyebrow">Физика · Тема ${topic.number}</p><h1>${esc(topic.title)}</h1></header>${renderToStaticMarkup(React.createElement(NotesContent,{content:note.content,diagramDirectory:"physics-new-diagrams"})).replace(/\/physics-new-diagrams\/([a-z0-9_-]+\.png)/g,(_,name)=>"data:image/png;base64,"+fs.readFileSync(path.join(root,"public/physics-new-diagrams",name)).toString("base64"))}</section>`;
}
function html(ts, ns) {
  const all=ts.length>1,title=all?"Физика — полный конспект":ts[0].title;
  const toc=all?`<section class="toc"><h1>Содержание</h1><ol>${ts.map(t=>`<li>${esc(t.title)}</li>`).join("")}</ol></section>`:"";
  return `<!doctype html><html lang="ru"><meta charset="utf-8"><title>${esc(title)}</title><style>${css}:root{--brand:#3455e8;--muted:#667085}body{font-family:Arial,sans-serif}.topic+.topic,.toc{break-before:page}.toc{break-after:page}.toc li{margin:12px}.cover h1{font-size:32pt;letter-spacing:-.025em}</style><section class="cover"><div class="cover-brand"><img src="data:image/png;base64,${logo}" alt="Themiteus Prep"></div><div class="cover-rule"></div><p class="cover-kicker">IGCSE PHYSICS · 0625</p><h1>${esc(title)}</h1><p class="cover-subtitle">Конспект для повторения · 2026–2028</p><div class="cover-bottom"><span>Themiteus Prep</span><span>themiteus.study</span></div></section><main>${toc}${ts.map((t,i)=>article(t,ns[i])).join("")}</main></html>`;
}
const chrome=process.env.CHROME_PATH||"C:/Program Files/Google/Chrome/Application/chrome.exe";
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"physics-ru-")), output=path.join(root,"public/physics-pdfs/ru");
fs.mkdirSync(output,{recursive:true});
function print(markup,dest) {
 const file=path.join(temp,"note.html");fs.writeFileSync(file,markup);fs.mkdirSync(path.dirname(dest),{recursive:true});
 const r=spawnSync(chrome,["--headless=new","--disable-gpu","--no-sandbox","--no-first-run","--no-pdf-header-footer","--user-data-dir="+path.join(temp,"profile"),"--print-to-pdf="+dest,pathToFileURL(file).href],{encoding:"utf8",timeout:120000,windowsHide:true});
 if(r.error||r.status!==0||!fs.existsSync(dest)||fs.statSync(dest).size<5000)throw Error("PDF failed: "+dest+" "+r.stderr);
}
for(let i=0;i<topics.length;i++){print(html([topics[i]],[notes[i]]),path.join(output,topics[i].slug+".pdf"));console.log(i+1,topics[i].slug);}
print(html(topics,notes),path.join(root,"public/revision-notes-complete/physics-ru.pdf"));
console.log("Russian Physics PDFs generated.");
