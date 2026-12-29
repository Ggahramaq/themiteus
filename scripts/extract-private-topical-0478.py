"""Extract private question images from the user-supplied 0478 PDF.

Requires pdfplumber, pypdfium2 and Pillow. The output is a working copy;
the published crops and manifest live in public/topical-0478. Mark totals deliberately require review.
"""
from pathlib import Path
import json
import re
import sys
import pdfplumber

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / '0478_01_Data_Representation_Questions.pdf'
OUT = ROOT / 'private' / 'topical-0478'
IMAGES = OUT / 'questions'
TOPICS = {'1.1': 'Number systems', '1.2': 'Text, sound and images', '1.3': 'Data storage and compression'}
CATEGORIES = {'Definition': 'Definition Questions', 'Theory': 'Theory Questions', 'Practice': 'Practice Questions'}

def extract():
    IMAGES.mkdir(parents=True, exist_ok=True)
    reviewed_path = OUT / 'reviewed-marks.json'
    reviewed = json.loads(reviewed_path.read_text(encoding='utf-8')) if reviewed_path.exists() else {}
    manifest = []
    failures = []
    with pdfplumber.open(SOURCE) as pdf:
        for page_num, page in enumerate(pdf.pages, 1):
            words = page.extract_words()
            subtopics = [w for w in words if w['text'] in TOPICS]
            categories = [w for w in words if w['text'] in CATEGORIES]
            heads = [w for w in words if w['text'] == 'Question']
            for i, head in enumerate(heads):
                boundary = heads[i + 1]['top'] if i + 1 < len(heads) else page.height
                preceding_topics = [w for w in subtopics if w['top'] < head['top']]
                preceding_categories = [w for w in categories if w['top'] < head['top']]
                if not preceding_topics or not preceding_categories:
                    failures.append(f'Page {page_num}, entry {i + 1}: missing chapter heading')
                    continue
                subtopic = preceding_topics[-1]['text']
                category = preceding_categories[-1]['text']
                line = [w for w in words if abs(w['top'] - head['top']) < 6]
                numbers = [w for w in line if re.fullmatch(r'\d+', w['text']) and 90 < w['x0'] < 145]
                refs = [w['text'] for w in line if re.fullmatch(r'0478/\d{2}/[A-Z]/[A-Z]/\d{2}', w['text'])]
                parts = [w['text'] for w in line if re.fullmatch(r'Q\d+(?:\([a-zivx]+\))*', w['text'])]
                images = [im for im in page.images if head['top'] < im['top'] < boundary]
                if len(numbers) != 1 or len(refs) != 1 or len(parts) != 1 or not images:
                    failures.append(f'Page {page_num}, entry {i + 1}: ambiguous metadata or image')
                    continue
                number = int(numbers[0]['text'])
                bottom = max(im['bottom'] for im in images) + 5
                if bottom >= boundary:
                    failures.append(f'Question {number}: image intersects next heading')
                    continue
                target = IMAGES / f'{number:02d}.png'
                page.crop((35, max(0, head['top'] - 5), 560, min(page.height, bottom))).to_image(resolution=180).save(target, format='PNG')
                manifest.append({'id': f'0478-data-representation-{number:02d}', 'questionNumber': number,
                    'syllabusCode': '0478', 'chapter': '1. Data Representation',
                    'subtopic': f'{subtopic} {TOPICS[subtopic]}', 'category': CATEGORIES[category],
                    'examinationReference': f'{refs[0]} {parts[0]}', 'maximumMarks': reviewed.get(str(number)),
                    'imagePath': f'questions/{number:02d}.png', 'sourcePage': page_num,
                    'verification': 'marks reviewed; crop requires full review' if str(number) in reviewed else 'crop and maximum marks require manual review'})
    manifest.sort(key=lambda q: q['questionNumber'])
    expected = list(range(1, 79))
    if [q['questionNumber'] for q in manifest] != expected:
        failures.append('Question numbers are incomplete or duplicated')
    (OUT / 'manifest.json').write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    (OUT / 'extraction-report.json').write_text(json.dumps({'extracted': len(manifest), 'failures': failures, 'marksRequiringReview': sum(q['maximumMarks'] is None for q in manifest)}, indent=2) + '\n', encoding='utf-8')
    print(f'Extracted {len(manifest)} question images. Extraction errors: {len(failures)}. Maximum marks requiring review: {sum(q['maximumMarks'] is None for q in manifest)}.')
    for failure in failures:
        print(failure)
    return bool(failures)

if __name__ == '__main__':
    sys.exit(extract())
