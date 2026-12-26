# Economics PDF generation

The downloadable booklets are pre-generated from `notes.json`, `topics.json`, and the same `NotesContent` React component used by the online reader. This lets the site serve PDFs as static files without a browser or PDF service in production.

After changing notes, topics, the renderer, the print stylesheet, the font, the cover logo, or the generator, run `npm run pdf:economics` and include the resulting files in `public/economics-pdfs`. Chrome or Chromium must be installed; set `CHROME_PATH` if it is not in a standard location. Chromium renders selectable, tagged A4 PDFs with embedded fonts and vector diagrams. Generation is intentionally done on demand, not on each page view. To generate to a separate directory for review, set `ECONOMICS_PDF_OUTPUT` to that directory before running the command.

`npm run build` checks the source fingerprint and required files before building so an updated note cannot be deployed with an old PDF. The fingerprint normalizes text line endings so it is the same on Windows and Linux. Regeneration is manual and needs to be run again whenever a fingerprinted source changes.

The renderer preserves diagram references where the source does not contain enough information to reconstruct a graph accurately. Consult `app/revision-notes/economics/CONTENT_REVIEW.md` for known source issues.

The Russian edition uses the supplied `new-source.ru.md`. Run `npm run pdf:economics:ru` to reimport the six translated topics and regenerate the individual Russian PDFs in `public/economics-pdfs/ru` and the combined `public/revision-notes-complete/economics-ru.pdf`. Both editions are checked at build time. Russian diagram captions use the translated source while the supplied PNG artwork is unchanged.
