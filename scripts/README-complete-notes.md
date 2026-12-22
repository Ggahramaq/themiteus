# Complete subject PDFs

The sidebar links to `public/revision-notes-complete/`. After changing a subject's topics or regenerating its chapter PDFs, regenerate the complete PDFs too:

```sh
python -m pip install pypdf
python scripts/generate-complete-notes.py
```

The script follows the order in each reader's topic data, fails if a chapter PDF is missing, and verifies the page count of each combined file.
