import json, pathlib
from pypdf import PdfReader
root=pathlib.Path('.')
topics=json.loads((root/'app/revision-notes/economics/topics.json').read_text(encoding='utf-8'))
for t in topics:
 p=root/'public/economics-pdfs'/f"{t['slug']}.pdf"
 r=PdfReader(p)
 text=' '.join(' '.join((page.extract_text() or '').split()) for page in r.pages)
 assert len(r.pages)>=2 and t['title'] in text and 'Topic complete.' in text, (t['slug'],len(r.pages))
 assert all(len((page.extract_text() or '').strip()) > 25 for page in r.pages), t['slug']
 print(f"{t['slug']}: {len(r.pages)} pages, {len(text)} characters")
print('All 29 PDFs have selectable text, a correct title, a closing, and no empty pages.')

