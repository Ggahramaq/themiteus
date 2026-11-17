import json, pathlib, subprocess
from PIL import Image, ImageDraw
from concurrent.futures import ThreadPoolExecutor
root=pathlib.Path.cwd(); tmp=root/'.qa-pdf/current-review'
topics=json.loads((root/'app/revision-notes/economics/topics.json').read_text(encoding='utf-8'))
poppler=r'C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1116-1220-0_26.1116.1220.0_x64__3k8sg7r9htsxt\dependencies\native\poppler\Library\bin\pdftoppm.exe'
def render(pair):
 i,t=pair; out=tmp/str(i); out.mkdir(exist_ok=True)
 subprocess.run([poppler,'-r','35','-png',str(root/'public/economics-pdfs'/f"{t['slug']}.pdf"),str(out/'p')],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
 return (i,t,sorted(out.glob('p-*.png')))
with ThreadPoolExecutor(max_workers=4) as pool: rendered=sorted(pool.map(render,enumerate(topics)))
items=[(t['title'],p) for i,t,files in rendered for p in files]
for start in range(0,len(items),24):
 group=items[start:start+24]; sheet=Image.new('RGB',(4*330,6*460),'#e7e7e7'); d=ImageDraw.Draw(sheet)
 for j,(title,p) in enumerate(group):
  im=Image.open(p).convert('RGB'); im.thumbnail((312,425)); x=(j%4)*330+9; y=(j//4)*460+20; sheet.paste(im,(x,y)); d.text((x,y-16),f'{title[:34]} {p.stem}',fill='black')
 sheet.save(tmp/f'sheet-{start//24+1}.png')
print('pages',len(items),'sheets',(len(items)+23)//24)
