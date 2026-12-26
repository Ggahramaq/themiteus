/* eslint-disable @typescript-eslint/no-require-imports */
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),ts=require("typescript"),React=require("react"),{renderToStaticMarkup}=require("react-dom/server"),root=path.resolve(__dirname,"..");
require.extensions[".tsx"]=(module,file)=>module._compile(ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText,file);
for(const [subject,renderer,folder] of [["english","biology/notes-content.tsx","igcse-english-azeri-diagrams"],["economics","economics/notes-content.az.tsx","igcse-econ-azeri-diagrams"],["chemistry","biology/notes-content.tsx","igcse-chemistry-azeri-diagrams"],["maths","biology/notes-content.tsx","igcse-math-extended-azeri-diagrams"]]){
 const {NotesContent}=require(path.join(root,"app/revision-notes",renderer)),notes=require(path.join(root,"app/revision-notes",subject,"notes.az.json"));let images=0;
 for(const note of notes){const html=renderToStaticMarkup(React.createElement(NotesContent,{content:note.content,diagramDirectory:folder}));for(const [,file] of note.content.matchAll(/!\[[^\]]*\]\((?:diagrams|econ_diagrams)\/([^/)]+)\)/g)){assert.ok(html.includes(`src="/${folder}/${file}"`),subject+": "+file);images++;}}
 console.log(subject,notes.length,"chapters,",images,"rendered diagrams.");
}
