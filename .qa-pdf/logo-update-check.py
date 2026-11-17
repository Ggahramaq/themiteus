import json,pathlib
from pypdf import PdfReader
root=pathlib.Path.cwd(); topics=json.loads((root/'app/revision-notes/economics/topics.json').read_text(encoding='utf-8'))
errors=[]
for t in topics:
 name=t['slug']+'.pdf'; old=PdfReader(root/'public/economics-pdfs'/name); new=PdfReader(root/'.qa-pdf/logo-update-staged'/name)
 if len(old.pages)!=len(new.pages): errors.append((name,'page count changed',len(old.pages),len(new.pages)));continue
 if t['title'] not in ' '.join((new.pages[0].extract_text() or '').split()): errors.append((name,'cover title missing'))
 if not list(new.pages[0].images): errors.append((name,'cover image missing'))
 for i in range(1,len(old.pages)):
  if (old.pages[i].extract_text() or '') != (new.pages[i].extract_text() or ''): errors.append((name,'page text changed',i+1))
print('Checked',len(topics),'cover titles, cover images, page counts and content-page text; issues:',len(errors))
for e in errors: print(e)
if errors: raise SystemExit(1)
