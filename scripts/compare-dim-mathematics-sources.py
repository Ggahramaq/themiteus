"""Compare extractable prose in the supplied PDF and HTML (MathML is checked separately)."""
import difflib
import html.parser
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
import pdfplumber
from PIL import Image, ImageChops, ImageStat
from pypdf import PdfReader


class TextOnly(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_main = False
        self.math_depth = 0
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if tag == "main":
            self.in_main = True
        elif tag == "math":
            self.math_depth += 1

    def handle_endtag(self, tag):
        if tag == "main":
            self.in_main = False
        elif tag == "math":
            self.math_depth -= 1

    def handle_data(self, data):
        if self.in_main and not self.math_depth:
            self.parts.append(data)


def words(text):
    return re.findall(r"[a-z]+(?:['’][a-z]+)?", text.lower())


parser = TextOnly()
with open(sys.argv[1], encoding="utf-8") as source:
    parser.feed(source.read())
with pdfplumber.open(sys.argv[2]) as pdf:
    pages = [(page.extract_text() or "") for page in pdf.pages]
pdf_text = " ".join(re.sub(r"THEMITEUS PREP / MATHEMATICS|Number, Algebra and Geometry \d+", "", page) for page in pages)
pdf_words, html_words = words(pdf_text), words(" ".join(parser.parts))
matcher = difflib.SequenceMatcher(None, pdf_words, html_words, autojunk=False)
gaps = [" ".join(pdf_words[a:b]) for op, a, b, _, _ in matcher.get_opcodes() if op in ("delete", "replace") and b-a >= 5]
print(f"PDF: {len(pages)} pages, {len(pdf_words)} prose words; HTML: {len(html_words)} prose words.")
print(f"PDF-only sequences of five or more words: {len(gaps)}")
for gap in gaps:
    print("-", gap[:300])

inventory = json.loads(Path("app/revision-notes/dim/math/image-inventory.json").read_text(encoding="utf-8"))
by_dimensions = defaultdict(list)
for item in inventory:
    with Image.open(Path("public") / item["asset"]) as image:
        rgb = image.convert("RGB")
        by_dimensions[rgb.size].append((item["alt"], rgb.copy()))
best = {}
reader = PdfReader(sys.argv[2])
photo_objects = 0
for page in reader.pages:
    for image_file in page.images:
        image = image_file.image
        if image.mode == "RGB" and image.width >= 70 and image.height >= 50:
            photo_objects += 1
        if image.size in by_dimensions:
            for alt, expected in by_dimensions[image.size]:
                difference = ImageStat.Stat(ImageChops.difference(image.convert("RGB"), expected)).mean
                error = sum(difference) / len(difference)
                best[alt] = min(best.get(alt, 255), error)
matched = [alt for alt, error in best.items() if error < 5]
print(f"Photographs matching the PDF by dimensions and image similarity: {len(matched)}/{len(inventory)}")
print(f"PDF RGB photo-sized image objects: {photo_objects}; remaining PDF images include transparent mathematical notation.")
for item in inventory:
    if item["alt"] not in matched:
        print("- Needs visual comparison:", item["alt"], "mean pixel difference:", round(best.get(item["alt"], 255), 2))
