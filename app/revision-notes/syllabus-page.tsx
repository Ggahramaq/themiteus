import Link from "next/link";
import { ArrowRight, ChevronRight, ExternalLink } from "lucide-react";
import { Translate } from "../i18n/language";

const syllabuses = {
  biology: { subject: "Biology", code: "0610", years: "2026–2028", pdf: "697203-2026-2028-syllabus.pdf", update: "748912-2026-2028-syllabus-update.pdf", page: "cambridge-igcse-biology-0610", firstSlug: "characteristics-and-classification-of-living-organisms", firstTitle: "Characteristics and classification of living organisms" },
  chemistry: { subject: "Chemistry", code: "0620", years: "2026–2028", pdf: "697205-2026-2028-syllabus.pdf", update: "763304-2026-2028-syllabus-update.pdf", page: "cambridge-igcse-chemistry-0620", firstSlug: "states-of-matter", firstTitle: "States of matter" },
  "computer-science": { subject: "Computer Science", code: "0478", years: "2026–2028", pdf: "697167-2026-2028-syllabus.pdf", update: "711263-2026-2028-syllabus-update.pdf", page: "cambridge-igcse-computer-science-0478", firstSlug: "data-representation", firstTitle: "Data representation" },
  economics: { subject: "Economics", code: "0455", years: "2027–2029", pdf: "718148-2027-2029-syllabus.pdf", page: "cambridge-igcse-economics-0455", firstSlug: "basic-economic-problem", firstTitle: "The basic economic problem" },
  english: { subject: "First Language English", code: "0500", years: "2027–2029", pdf: "718783-2027-2029-syllabus.pdf", page: "cambridge-igcse-english-first-language-0500", firstSlug: "reading", firstTitle: "Paper 1: Reading" },
  french: { subject: "French (Foreign Language)", code: "0520", years: "2025–2027", pdf: "664620-2025-2027-syllabus.pdf", update: "683343-2025-2027-syllabus-update.pdf", page: "cambridge-igcse-french-foreign-language-0520", firstSlug: "listening", firstTitle: "Listening - Paper 1" },
  maths: { subject: "Mathematics", code: "0580", years: "2025–2027", pdf: "662466-2025-2027-syllabus.pdf", update: "709706-2025-2027-syllabus-update.pdf", page: "cambridge-igcse-mathematics-0580", firstSlug: "number", firstTitle: "Number" },
  physics: { subject: "Physics", code: "0625", years: "2026–2028", pdf: "697209-2026-2028-syllabus.pdf", update: "748914-2026-2028-syllabus-update.pdf", page: "cambridge-igcse-physics-0625", firstSlug: "motion-forces-and-energy", firstTitle: "Motion, forces and energy" },
} satisfies Record<string, { subject: string; code: string; years: string; pdf: string; update?: string; page: string; firstSlug: string; firstTitle: string }>;

export type SyllabusSubject = keyof typeof syllabuses;

export default function SyllabusPage({ subjectKey }: { subjectKey: SyllabusSubject }) {
  const syllabus: { subject: string; code: string; years: string; pdf: string; update?: string; page: string; firstSlug: string; firstTitle: string } = syllabuses[subjectKey];
  const basePath = `/revision-notes/${subjectKey}`;
  const pdfUrl = `https://www.cambridgeinternational.org/Images/${syllabus.pdf}`;
  return <main id="main" className="economics-main">
    <nav className="economics-breadcrumbs" aria-label="Breadcrumb"><Link href="/"><Translate text="Home" /></Link><ChevronRight aria-hidden="true" /><Link href="/revision-notes">IGCSE</Link><ChevronRight aria-hidden="true" /><Link href={basePath}>{syllabus.subject}</Link><ChevronRight aria-hidden="true" /><span aria-current="page"><Translate text="Syllabus" /></span></nav>
    <article className="economics-article">
      <header className="economics-article-header"><p className="economics-eyebrow">IGCSE · 00</p><h1><Translate text="Syllabus" /></h1><p>Cambridge IGCSE {syllabus.subject} {syllabus.code} · {syllabus.years}</p></header>
      <div className="economics-content syllabus-content">
        <p><Translate text="Read the official Cambridge syllabus below. Choose the syllabus for the year you take your examination." /></p>
        <div className="syllabus-links">
          <a href={pdfUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /><Translate text="Open official syllabus PDF" /></a>
          {syllabus.update && <a href={`https://www.cambridgeinternational.org/Images/${syllabus.update}`} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /><Translate text="Read syllabus update" /></a>}
          <a href={`https://www.cambridgeinternational.org/programmes-and-qualifications/${syllabus.page}/`} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /><Translate text="Other syllabus years" /></a>
        </div>
        <iframe className="syllabus-document" title={`Cambridge IGCSE ${syllabus.subject} ${syllabus.code} syllabus ${syllabus.years}`} src={pdfUrl} loading="lazy" />
        <p className="syllabus-source"><Translate text="Source: Cambridge International Education. If the PDF does not appear, use the link above to open it." /></p>
      </div>
      <nav className="economics-next" aria-label="Chapter navigation"><div /><Link href={`${basePath}/${syllabus.firstSlug}`}><span><Translate text="Next chapter" /> <ArrowRight size={16} aria-hidden="true" /></span><strong>{subjectKey === "economics" ? <Translate text={syllabus.firstTitle} /> : syllabus.firstTitle}</strong></Link></nav>
    </article>
  </main>;
}
