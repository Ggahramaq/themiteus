# Past paper metadata import

The index contains metadata only. Do not download or host examination documents. Obtain permission for any automated collection and follow PapaCambridge's terms and robots policy. Where automated access is not permitted or its status is unknown, review the source pages manually.

Prepare a JSON array using the `Paper` fields in `app/past-papers/paper-data.ts`. Each record must have a manually verified PapaCambridge viewer URL and original filename, plus its subject slug, syllabus code, year, session, paper number, variant and document type. Use `null` for a missing paper or variant. Check the document, year and session against the source before including it; a valid filename or URL alone does not verify a resource.

Run `node scripts/import-past-papers.mjs path/to/reviewed-records.json`. This replaces the index after validation; supply the full intended index, including previously reviewed records. The importer rejects malformed records, unsupported domains and duplicate URLs or filenames. It does not contact the source or verify its completeness, permissions or link availability. Review source updates and remove unavailable or incorrect entries before importing again.

## Manual collection without automated access

The source's automated-access policy has not been established. Until permission is confirmed, open each PapaCambridge session and document viewer in your own browser and verify that the viewer and its file match. Do not enter a guessed URL. For standard Cambridge filenames, create `reviewed-links.tsv` in the project root with one document per line: the original filename, one actual tab character, then its copied viewer URL. Lines beginning with `#` are ignored. Use a plain-text editor; do not add a header. The existing Biology index remains included when preparing the next import.

In PowerShell from the project folder:

```powershell
notepad reviewed-links.tsv
node scripts/prepare-manual-paper-import.mjs reviewed-links.tsv reviewed-papers.json
node scripts/import-past-papers.mjs reviewed-papers.json
npm run build
```

Review `reviewed-papers.json` before the third command. The preparation script derives metadata for standard 2000–2099 Cambridge filenames (`m`, `s` and `w` sessions), rejects ambiguous filenames, preserves existing records and deduplicates identical filenames. It does not contact the website or verify that a URL points to the named document. For specimen files, unusual names or corrections, edit the complete JSON by hand using the `Paper` schema, check each field and run the importer. Keep a backup before replacing an existing index. The actual PDF files remain on PapaCambridge.
