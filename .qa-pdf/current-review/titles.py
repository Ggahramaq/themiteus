import json,pathlib,re
from pypdf import PdfReader
root=pathlib.Path.cwd(); topics=json.loads((root/'app/revision-notes/economics/topics.json').read_text(encoding='utf-8'))
for t in topics:
 r=PdfReader(root/'public/economics-pdfs'/f"{t['slug']}.pdf")
 cover=' '.join((r.pages[0].extract_text() or '').split())
 title=' '.join(t['title'].split())
 if title not in cover: print('COVER TITLE MISSING',t['slug'])
 final=' '.join((r.pages[-1].extract_text() or '').split())
 if 'Topic complete.' in final:
  before=final.split('Topic complete.')[0]
  before=re.sub(r'THEMITEUS PREP\s*/\s*IGCSE ECONOMICS','',before,flags=re.I).strip()
  if len(before)<70: print('SPARSE FINAL PAGE',t['slug'], 'page',len(r.pages),repr(before[:70]))
print('Checked cover titles and final-page text for',len(topics),'PDFs')
