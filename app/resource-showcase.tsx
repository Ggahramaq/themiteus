"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Translate } from "./i18n/language";
import "./resource-showcase.css";

function ShowcaseLink({ href, text }: { href: string; text: string }) {
  return <Link className="showcase-link" href={href}><Translate text={text} /><ArrowRight size={17} aria-hidden="true" /></Link>;
}

export default function ResourceShowcase() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.12 });
  return <section ref={ref} className={`resource-showcase${visible ? " is-visible" : ""}`} aria-labelledby="showcase-heading">
    <div className="shell">
      <div className="showcase-heading showcase-enter"><h2 id="showcase-heading"><Translate text="Less studying time. More efficient preparation." /></h2><p><Translate text="Everything you need to prepare, organised around your syllabus." /></p></div>
      <div className="showcase-grid">
        <article className="showcase-card showcase-notes showcase-enter showcase-enter-notes">
          <div className="showcase-copy"><p className="showcase-category"><Translate text="Revision Notes" /></p><h3><Translate text="Your syllabus. Nothing extra." /></h3><p><Translate text="Study the right materials based on questions you are given in the official exam. Structured materials, downloadable PDFs and accessible syllabus preview." /></p><ShowcaseLink href="/revision-notes" text="Explore revision notes" /></div>
          <div className="showcase-preview showcase-note-preview" aria-hidden="true">
            <div className="showcase-preview-top"><span>DIM · <Translate text="Mathematics" /></span><span><Translate text="Revision notes" /></span></div>
            <div className="showcase-note-body"><div><p className="showcase-preview-kicker"><Translate text="Real numbers" /></p><h4><Translate text="Prime factorisation" /></h4><p><Translate text="Express a number as a product of its prime factors." /></p><div className="showcase-formula">180 = 2² × 3² × 5</div></div><div className="showcase-diagram"><Image src="/dim-math-new-diagrams/factor_tree.png" alt="" width={1302} height={569} sizes="(max-width: 650px) 45vw, 320px" /></div></div>
            <p className="showcase-preview-caption"><Translate text="Illustrative preview" /></p>
          </div>
        </article>
        <article className="showcase-card showcase-secondary showcase-enter showcase-enter-papers">
          <div className="showcase-copy"><p className="showcase-category"><Translate text="Past Papers" /></p><h3><Translate text="Practise learned materials." /></h3><p><Translate text="Find pastpapers with mark schemes for different subjects and years. Easily acessible and organised for consistent practice." /></p></div>
          <div className="showcase-preview showcase-papers-preview" aria-hidden="true">
            <div className="showcase-preview-top"><span>IGCSE · <Translate text="Chemistry" /> 0620</span><span>2026</span></div>
            <div className="showcase-papers-session"><Translate text="May / June" /></div>
            {["11", "12"].map((paper, index) => <div className="showcase-paper-row" key={paper}><span><strong><Translate text="Paper" /> {paper}</strong><small>0620 · <Translate text="Variant" /> {index + 1}</small></span><span className="showcase-paper-actions"><i><Translate text="Question paper" /></i><i><Translate text="Mark scheme" /></i></span></div>)}
            <p className="showcase-preview-caption"><Translate text="Illustrative preview" /></p>
          </div>
          <ShowcaseLink href="/past-papers" text="Explore past papers" />
        </article>
        <article id="sample" className="showcase-card showcase-secondary showcase-enter showcase-enter-tools">
          <div className="showcase-copy"><p className="showcase-category"><Translate text="Exam Tools" /></p><h3><Translate text="Know your academic level." /></h3><p><Translate text="Understand you current knowledge in a certain subject via practical examination tools." /></p></div>
          <div className="showcase-preview showcase-tool-preview" aria-hidden="true">
            <div className="showcase-preview-top"><span><Translate text="Questions by Topics" /></span><span><Translate text="Choose Topic" /></span></div>
            <div className="showcase-tool-body"><strong><Translate text="Choose your topic" /></strong><div className="showcase-tool-fields"><span><small><Translate text="Subject" /></small><b>IGCSE <Translate text="Biology" /> (0610)<ChevronDown size={14} /></b></span><span><small><Translate text="Chapter" /></small><b><Translate text="Enzymes" /><ChevronDown size={14} /></b></span></div><span className="showcase-tool-button"><Translate text="Start Practice" /></span></div>
            <p className="showcase-preview-caption"><Translate text="Illustrative preview" /></p>
          </div>
          <ShowcaseLink href="/tools/questions-by-topics" text="Explore exam tools" />
        </article>
      </div>
    </div>
  </section>;
}
