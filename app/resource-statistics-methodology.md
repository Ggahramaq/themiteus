# Landing-page resource statistics

`resource-statistics.ts` is evaluated on the server when the landing page is rendered. Its registry lists the published IGCSE and DIM Year 9 subject readers and their existing topic, note and PDF sources. Register a newly published subject reader there when it is added; additions to an already registered reader are counted automatically.

- **Revision topics:** unique pathway/subject/slug combinations in a reader's topic list with nonempty matching note content. Excludes syllabus links, translations, old slugs and unpublished navigation placeholders.
- **Downloadable topic PDFs:** counted once for each qualifying topic when its corresponding nonempty PDF exists in the reader's public PDF directory. Different languages, combined-subject PDFs and extra legacy files are not counted separately.
- **Subjects:** unique pathway/subject combinations with at least one qualifying topic. For example, DIM French and IGCSE French are distinct courses, while the IGCSE grading variants of a subject are not separate subjects.
- **Exam pathways:** unique pathways containing at least one qualifying topic. Currently these are IGCSE and DIM Year 9; unreleased SAT and DIM Year 11 notes are excluded.

Practice-question and past-paper totals are not displayed: the collections refer to externally hosted papers and their current availability has not been independently verified. In particular, the multiple-choice banks are designed to show questions in linked PDFs rather than contain their text, and unverified records are also present. Do not infer availability from the number of indexed links.
