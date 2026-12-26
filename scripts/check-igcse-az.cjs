/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),ts=require("typescript"),React=require("react"),{renderToStaticMarkup}=require("react-dom/server"),root=path.resolve(__dirname,"..");
require.extensions[".tsx"]=(module,file)=>module._compile(ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText,file);
for(const [subject,renderer,folder] of [["biology","biology/notes-content.tsx","igcse-bio-azeri-diagrams"],["physics","physics/notes-content.az.tsx","igcse-phy-azeri-diagrams"],["french","biology/notes-content.tsx","igcse-french-azeri-diagrams"],["computer-science","computer-science/notes-content.az.tsx","igcse-cs-azeri-diagrams"]]){
 const {NotesContent}=require(path.join(root,"app/revision-notes",renderer)),notes=require(path.join(root,"app/revision-notes",subject,"notes.az.json"));let images=0;
 for(const note of notes){const html=renderToStaticMarkup(React.createElement(NotesContent,{content:note.content,diagramDirectory:folder}));for(const [,file] of note.content.matchAll(/!\[[^\]]*\]\((?:diagrams|cs_diagrams)\/([^/)]+)\)/g)){assert.ok(html.includes(`src="/${folder}/${file}"`),subject+": "+file);images++;}}
 console.log(subject,notes.length,"chapters,",images,"rendered diagrams.");
}
