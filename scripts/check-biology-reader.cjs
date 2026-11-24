/* eslint-disable @typescript-eslint/no-require-imports */
// Render every published Biology page and check its navigation and PDF metadata.
const fs = require('node:fs');
const Module = require('node:module');
const { execFileSync } = require('node:child_process');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const originalLoad = Module._load;
Module._load = function (name, parent, main) {
  if (name === 'next/navigation') return { notFound: () => { throw Error('Not found'); }, usePathname: () => '/revision-notes/biology/human-nutrition' };
  if (name === 'next/link') return function Link({href, children, ...props}) { delete props.prefetch; return React.createElement('a', { ...props, href }, children); };
  return originalLoad.call(this, name, parent, main);
};
for (const ext of ['.ts', '.tsx']) require.extensions[ext] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true, resolveJsonModule: true, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { default: Page, generateStaticParams } = require('../app/revision-notes/biology/[topic]/page.tsx');
const { default: ReaderShell } = require('../app/revision-notes/economics/reader-shell.tsx');
const { topics, basePath } = require('../app/revision-notes/biology/data.ts');
const notes = require('../app/revision-notes/biology/notes.json');
const assert = (condition, message) => { if (!condition) throw Error(message); };
async function main() {
  assert(JSON.stringify(generateStaticParams().map(x => x.topic)) === JSON.stringify(topics.map(x => x.slug)), 'Static parameters differ from topics');
  assert(notes.length === topics.length, 'Topic and note counts differ');
  for (let i = 0; i < topics.length; i++) {
    const topic = topics[i];
    assert(notes[i].slug === topic.slug && notes[i].content.length > 200, `Missing content: ${topic.slug}`);
    const html = renderToStaticMarkup(await Page({params: Promise.resolve({topic: topic.slug})}));
    assert(html.includes(`<h1>${topic.title}</h1>`) && html.includes('Download PDF'), `Missing title or button: ${topic.slug}`);
    for (const adjacent of [topics[i - 1], topics[i + 1]].filter(Boolean)) assert(html.includes(`href="${basePath}/${adjacent.slug}"`), `Missing adjacent link: ${topic.slug}`);
    const file = `public/biology-pdfs/${topic.slug}.pdf`;
    assert(fs.existsSync(file), `Missing PDF: ${file}`);
    if (process.env.PDFINFO_PATH) {
      const info = execFileSync(process.env.PDFINFO_PATH, [file], {encoding:'utf8'});
      assert(info.includes(`Title:           ${topic.title} | IGCSE Biology | Themiteus Prep`), `Incorrect PDF title: ${topic.slug}`);
    }
  }
  const html = renderToStaticMarkup(React.createElement(ReaderShell, { subject:'Biology', subjectBasePath:basePath, subjectTopics:topics }, 'Reader'));
  for (const topic of topics) assert(html.includes(`href="${basePath}/${topic.slug}"`), `Missing sidebar link: ${topic.slug}`);
  assert(html.includes(`All topics <small>${topics.length}</small>`), 'Sidebar count differs from topics');
  console.log(`Rendered ${topics.length} pages; checked titles, buttons, previous/next links, sidebar links/count, PDFs${process.env.PDFINFO_PATH ? ', and PDF titles' : ''}.`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
