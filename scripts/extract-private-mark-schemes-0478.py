"""Prepare local mark-scheme crops and pair them with the existing question manifest."""
from pathlib import Path
import json
import re
import sys
import pdfplumber
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PRIVATE = ROOT / 'private' / 'topical-0478'
SOURCE = ROOT / '0478_02_Data_Representation_Mark_Schemes .pdf'
MARKS = [2,1,1,2,2,2,5,5,1,7, 2,1,2,2,1,1,2,2,2,2, 1,3,3,5,2,4,1,2,1,2, 1,1,2,2,1,1,1,1,1,2, 1,4,4,2,3,3,2,4,2,2, 2,1,2,2,1,1,1,4,3,2, 2,3,2,1,2,4,1,1,2,1, 1,2,1,1,3,1,3,4]

def main():
    manifest_path = PRIVATE / 'manifest.json'
    entries = json.loads(manifest_path.read_text(encoding='utf-8'))
    if len(entries) != 78 or [q['questionNumber'] for q in entries] != list(range(1, 79)) or len(MARKS) != 78:
        raise ValueError('The existing question manifest or mark list is incomplete')
    entries_by_number = {q['questionNumber']: q for q in entries}
    outputs = PRIVATE / 'mark-schemes'
    outputs.mkdir(parents=True, exist_ok=True)
    seen = set()
    with pdfplumber.open(SOURCE) as pdf:
        for page_num, page in enumerate(pdf.pages, 1):
            words = page.extract_words()
            heads = [w for w in words if w['text'] == 'Question']
            for i, head in enumerate(heads):
                boundary = heads[i + 1]['top'] if i + 1 < len(heads) else page.height
                line = [w for w in words if abs(w['top'] - head['top']) < 6]
                numbers = [w for w in line if re.fullmatch(r'\d+', w['text']) and 90 < w['x0'] < 150]
                refs = [w['text'] for w in line if re.fullmatch(r'0478/\d{2}/[A-Z]/[A-Z]/\d{2}', w['text'])]
                parts = [w['text'] for w in line if re.fullmatch(r'Q\d+(?:\([a-zivx]+\))*', w['text'])]
                images = [im for im in page.images if head['top'] < im['top'] < boundary]
                if len(numbers) != 1 or len(refs) != 1 or len(parts) != 1 or not images:
                    raise ValueError(f'Ambiguous metadata or missing image on page {page_num}, entry {i+1}')
                number = int(numbers[0]['text'])
                ref = f'{refs[0]} {parts[0]}'
                if number in seen or number not in entries_by_number or entries_by_number[number]['examinationReference'] != ref:
                    raise ValueError(f'Question {number}: duplicate or examination reference mismatch')
                bottom = max(im['bottom'] for im in images) + 5
                if bottom >= boundary:
                    raise ValueError(f'Question {number}: mark scheme intersects next heading')
                target = outputs / f'{number:02d}.png'
                page.crop((38, max(0, head['top'] - 5), min(page.width, 812), min(page.height, bottom))).to_image(resolution=180).save(target, format='PNG')
                with Image.open(target) as image:
                    image.verify()
                question_image = PRIVATE / entries_by_number[number]['imagePath']
                with Image.open(question_image) as image:
                    image.verify()
                entry = entries_by_number[number]
                entry['maximumMarks'] = MARKS[number - 1]
                entry['markSchemeImagePath'] = f'mark-schemes/{number:02d}.png'
                entry['markSchemeSourcePage'] = page_num
                entry['verification'] = 'number and examination reference matched; marks supplied by user'
                seen.add(number)
    if seen != set(range(1, 79)):
        raise ValueError(f'Missing mark schemes: {sorted(set(range(1,79))-seen)}')
    manifest_path.write_text(json.dumps(entries, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    (PRIVATE / 'reviewed-marks.json').write_text(json.dumps({str(i+1): mark for i, mark in enumerate(MARKS)}, indent=2) + '\n', encoding='utf-8')
    (PRIVATE / 'matching-report.json').write_text(json.dumps({'matched': len(seen), 'missing': [], 'method': 'question number and examination reference'}, indent=2) + '\n', encoding='utf-8')
    print(f'Matched and extracted {len(seen)} mark schemes; no missing entries.')

if __name__ == '__main__':
    try:
        main()
    except Exception as exc:
        print(f'Extraction stopped: {exc}', file=sys.stderr)
        sys.exit(1)
