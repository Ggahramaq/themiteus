"""Validate private crops against source image bounds, references, and render pixels."""
from pathlib import Path
import json
import re
import pdfplumber
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
PRIVATE = ROOT / 'private' / 'topical-0478'
entries = json.loads((PRIVATE / 'manifest.json').read_text(encoding='utf-8'))
failures = []
for source, key, page_key, left, right in [
    ('0478_01_Data_Representation_Questions.pdf', 'imagePath', 'sourcePage', 35, 560),
    ('0478_02_Data_Representation_Mark_Schemes .pdf', 'markSchemeImagePath', 'markSchemeSourcePage', 38, 812),
]:
    with pdfplumber.open(ROOT / source) as pdf:
        for entry in entries:
            number = entry['questionNumber']
            page = pdf.pages[entry[page_key]-1]
            words = page.extract_words()
            heads = [w for w in words if w['text'] == 'Question']
            head = None
            for candidate in heads:
                line = [w for w in words if abs(w['top'] - candidate['top']) < 6]
                nums = [int(w['text']) for w in line if re.fullmatch(r'\d+', w['text']) and 90 < w['x0'] < 150]
                if nums == [number]:
                    head = candidate
                    refs = [w['text'] for w in line if re.fullmatch(r'0478/\d{2}/[A-Z]/[A-Z]/\d{2}', w['text'])]
                    parts = [w['text'] for w in line if re.fullmatch(r'Q\d+(?:\([a-zivx]+\))*', w['text'])]
                    if len(refs)!=1 or len(parts)!=1 or f'{refs[0]} {parts[0]}' != entry['examinationReference']:
                        failures.append(f'{key} {number}: reference mismatch')
                    break
            if head is None:
                failures.append(f'{key} {number}: heading missing')
                continue
            later = [h['top'] for h in heads if h['top'] > head['top']]
            boundary = min(later, default=page.height)
            images = [im for im in page.images if head['top'] < im['top'] < boundary]
            if not images or any(im['x0'] < left or im['x1'] > right or im['bottom'] + 5 >= boundary for im in images):
                failures.append(f'{key} {number}: image bounds incomplete')
                continue
            box=(left,max(0,head['top']-5),min(page.width,right),min(page.height,max(im['bottom'] for im in images)+5))
            expected=page.crop(box).to_image(resolution=180).annotated.quantize(256, method=Image.Quantize.FASTOCTREE).convert('RGB')
            with Image.open(PRIVATE / entry[key]) as image:
                actual=image.convert('RGB')
                if actual.size != expected.size or actual.width < 1000 or ImageChops.difference(actual, expected).getbbox() is not None:
                    failures.append(f'{key} {number}: crop differs from source render')
print(f'Checked {len(entries)} question and {len(entries)} mark-scheme crops; failures: {len(failures)}')
for failure in failures:
    print(failure)
raise SystemExit(bool(failures))
