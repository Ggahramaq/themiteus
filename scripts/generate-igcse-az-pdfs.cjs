/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require("node:fs"),path=require("node:path"),os=require("node:os"),ts=require("typescript"),React=require("react");
const {renderToStaticMarkup}=require("react-dom/server"),{spawnSync}=require("node:child_process"),{pathToFileURL}=require("node:url");
const root=path.resolve(__dirname,".."),name=process.argv[2],configs={
 biology:{renderer:"biology/notes-content.tsx",images:"igcse-bio-azeri-diagrams",out:"biology-pdfs/az",css:"biology/biology.css",title:"Biologiya",code:"0610"},
 physics:{renderer:"physics/notes-content.az.tsx",images:"igcse-phy-azeri-diagrams",out:"physics-pdfs/az",css:"physics/physics-diagrams.css",title:"Fizika",code:"0625"},
 french:{renderer:"biology/notes-content.tsx",images:"igcse-french-azeri-diagrams",out:"igcse-french-pdfs/az",css:"biology/biology.css",title:"Fransız dili",code:"0520"},
 "computer-science":{renderer:"computer-science/notes-content.az.tsx",images:"igcse-cs-azeri-diagrams",out:"computer-science-pdfs/az",css:"computer-science/computer-science.css",title:"İnformatika",code:"0478"}
 ,english:{renderer:"biology/notes-content.tsx",images:"igcse-english-azeri-diagrams",out:"igcse-english-pdfs/az",css:"biology/biology.css",title:"İngilis dili",code:"0500"}
 ,economics:{renderer:"economics/notes-content.az.tsx",images:"igcse-econ-azeri-diagrams",out:"economics-pdfs/az",css:"economics/notes.css",title:"İqtisadiyyat",code:"0455"}
 ,chemistry:{renderer:"biology/notes-content.tsx",images:"igcse-chemistry-azeri-diagrams",out:"igcse-chemistry-pdfs/az",css:"biology/biology.css",title:"Kimya",code:"0620"}
 ,maths:{renderer:"biology/notes-content.tsx",images:"igcse-math-extended-azeri-diagrams",out:"igcse-maths-extended-pdfs/az",css:"biology/biology.css",title:"Riyaziyyat",code:"0580"}
},c=configs[name];if(!c)throw Error("Choose biology, physics, french or computer-science.");
const notes=require(path.join(root,"app/revision-notes",name,"notes.az.json"));
require.extensions[".tsx"]=(module,file)=>module._compile(ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText,file);
const {NotesContent}=require(path.join(root,"app/revision-notes",c.renderer));
const css=["scripts/economics-pdf.css","app/revision-notes/physics/physics.css","app/revision-notes/"+c.css].map(f=>fs.readFileSync(path.join(root,f),"utf8")).join("\n").replace("IGCSE ECONOMICS","IGCSE "+c.code);
const esc=s=>s.replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[x]));
function html(items){const all=items.length>1,title=all?c.title+" - tam konspekt":items[0].title,toc=all?`<section class="toc"><h1>Mündəricat</h1><ol>${items.map(n=>`<li><a href="#chapter-${n.number}">${esc(n.title)}</a></li>`).join("")}</ol></section>`:"";
 const sections=items.map(n=>`<section class="chapter" id="chapter-${n.number}"><header class="article-header"><p class="eyebrow">IGCSE ${c.code} - Mövzu ${n.number}</p><h1>${esc(n.title)}</h1></header>${renderToStaticMarkup(React.createElement(NotesContent,{content:n.content,diagramDirectory:c.images})).replace(new RegExp("/"+c.images+"/([a-z0-9_-]+\\.png)","g"),(_,file)=>"data:image/png;base64,"+fs.readFileSync(path.join(root,"public",c.images,file)).toString("base64"))}</section>`).join("");
 return `<!doctype html><html lang="az"><meta charset="utf-8"><title>${esc(title)}</title><style>${css}:root{--brand:#3455e8;--muted:#667085}body{font-family:Arial,sans-serif}.chapter+.chapter,.toc{break-before:page}.toc{break-after:page}.toc li{margin:8px}.toc a{color:#243b75;text-decoration:none}.biology-diagram img,.physics-supplied-diagram img,.cs-supplied-diagram img,.economics-supplied-diagram img{max-width:100%;max-height:150mm;width:auto;height:auto;object-fit:contain}.cover h1{font-size:32pt;letter-spacing:-.025em}</style><section class="cover"><div class="cover-rule"></div><p class="cover-kicker">IGCSE ${c.code}</p><h1>${esc(title)}</h1><p class="cover-subtitle">Təkrar konspekti</p><div class="cover-bottom"><span>Themiteus Prep</span><span>themiteus.study</span></div></section><main>${toc}${sections}</main></html>`;
}
const chrome=[process.env.CHROME_PATH,"C:/Program Files/Google/Chrome/Application/chrome.exe","C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe","/usr/bin/chromium"].find(p=>p&&fs.existsSync(p));if(!chrome)throw Error("Chrome or Chromium required.");
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"igcse-az-")),out=path.join(root,"public",c.out),combined=path.join(root,"public/revision-notes-complete",name+"-az.pdf");
fs.mkdirSync(out,{recursive:true});fs.mkdirSync(path.dirname(combined),{recursive:true});
function print(markup,dest){const f=path.join(temp,"note.html");fs.writeFileSync(f,markup);const r=spawnSync(chrome,["--headless=new","--disable-gpu","--no-sandbox","--no-first-run","--no-pdf-header-footer","--user-data-dir="+path.join(temp,"profile"),"--print-to-pdf="+dest,pathToFileURL(f).href],{encoding:"utf8",timeout:120000,windowsHide:true});if(r.error||r.status!==0||!fs.existsSync(dest)||fs.statSync(dest).size<5000)throw Error("PDF failed: "+dest+" "+(r.error||r.stderr));}
for(const n of notes){print(html([n]),path.join(out,n.slug+".pdf"));console.log(name,n.number,n.slug);}print(html(notes),combined);console.log(name,"complete");
