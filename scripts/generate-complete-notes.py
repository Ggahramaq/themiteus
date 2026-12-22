"""Combine the current sidebar chapters into one PDF per subject.

Requires pypdf. Run after regenerating any individual chapter PDFs.
"""
import json
import re
from pathlib import Path
from pypdf import PdfReader, PdfWriter

ROOT = Path(__file__).resolve().parent.parent
SUBJECTS = {
    "biology": "biology-pdfs",
    "chemistry": "igcse-chemistry-pdfs",
    "computer-science": "computer-science-pdfs",
    "economics": "economics-pdfs",
    "english": "igcse-english-pdfs",
    "french": "igcse-french-pdfs",
    "maths": "igcse-maths-extended-pdfs",
    "physics": "physics-pdfs",
    "dim/math": "dim-mathematics-pdfs",
    "dim/azerbaijan-language": "dim-azerbaijani-pdfs",
    "dim/french": "dim-french-pdfs",
}
output = ROOT / "public/revision-notes-complete"
output.mkdir(parents=True, exist_ok=True)
for subject, directory in SUBJECTS.items():
    folder = ROOT / "app/revision-notes" / subject
    if (folder / "topics.json").exists():
        slugs = [topic["slug"] for topic in json.loads((folder / "topics.json").read_text(encoding="utf-8"))]
    else:
        slugs = re.findall(r'\bslug:\s*"([^"]+)"', (folder / "data.ts").read_text(encoding="utf-8"))
    if not slugs:
        raise ValueError(f"No topics found for {subject}")
    writer = PdfWriter()
    pages = 0
    for slug in slugs:
        source = ROOT / "public" / directory / f"{slug}.pdf"
        reader = PdfReader(source)
        pages += len(reader.pages)
        writer.append(reader, outline_item=slug.replace("-", " ").title())
    destination = output / f"{subject.replace('/', '-')}.pdf"
    with destination.open("wb") as stream:
        writer.write(stream)
    if len(PdfReader(destination).pages) != pages:
        raise ValueError(f"Page count mismatch for {subject}")
    print(f"{subject}: {len(slugs)} chapters, {pages} pages")
