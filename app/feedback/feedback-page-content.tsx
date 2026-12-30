"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, type KeyboardEvent } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/language";
import { feedbackPageCopy } from "./feedback-page-copy";
import PrivateFeedbackForm from "./private-feedback-form";
import ReviewForm from "./review-form";

const modes = ["private", "review"] as const;
type Mode = typeof modes[number];

export default function FeedbackPageContent({ reviewsOpen }: { reviewsOpen: boolean }) {
  const { language } = useLanguage();
  const t = feedbackPageCopy[language];
  // The address holds the mode, so links, reloads and the switch always agree.
  const params = useSearchParams();
  const mode: Mode = params.get("mode") === "review" || params.has("review") ? "review" : "private";
  const tabs = useRef<Record<Mode, HTMLButtonElement | null>>({ private: null, review: null });
  const labels = { private: t.privateTab, review: t.reviewTab };
  const intro = mode === "review" ? t.review : { heading: t.heading, accent: "Themiteus.", intro: t.intro, section: t.section };

  function choose(next: Mode) {
    if (next !== mode) window.history.replaceState(null, "", next === "review" ? "/feedback?mode=review" : "/feedback");
  }
  function onKeyDown(event: KeyboardEvent) {
    const next = event.key === "Home" ? "private" : event.key === "End" ? "review" : event.key === "ArrowLeft" || event.key === "ArrowRight" ? modes[1 - modes.indexOf(mode)] : null;
    if (!next) return;
    event.preventDefault();
    choose(next);
    tabs.current[next]?.focus();
  }

  // No exit animation: waiting for one can leave the heading invisible after quick switches.
  return <MotionConfig reducedMotion="user" transition={{ duration: .2, ease: "easeOut" }}><main id="main" lang={language} className="feedback-page shell">
    <div className="feedback-introduction"><AnimatePresence initial={false}><motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <p className="community-eyebrow">{t.eyebrow}</p><h1>{intro.heading} <span>{intro.accent}</span></h1><p className="feedback-intro">{intro.intro}</p>
      <div className="feedback-reasons"><section><h2>{intro.section[0]}</h2><p>{intro.section[1]}</p><Link className="community-link feedback-explore" href="/reviews">{t.explore}<ArrowUpRight size={14} aria-hidden="true" /></Link></section></div>
    </motion.div></AnimatePresence></div>

    <div className="community-card feedback-panel">
      <div className="feedback-modes" role="tablist" aria-label={t.modes} onKeyDown={onKeyDown}>
        {modes.map((item) => <button key={item} ref={(node) => { tabs.current[item] = node; }} type="button" role="tab" id={`feedback-tab-${item}`} aria-selected={mode === item} aria-controls={`feedback-panel-${item}`} tabIndex={mode === item ? 0 : -1} onClick={() => choose(item)}>
          {mode === item && <motion.span className="feedback-modes-active" layoutId="feedback-mode" aria-hidden="true" />}<span>{labels[item]}</span>
        </button>)}
      </div>
      {/* Both forms stay mounted, so switching never loses a draft. */}
      {modes.map((item) => <motion.div key={item} role="tabpanel" id={`feedback-panel-${item}`} aria-labelledby={`feedback-tab-${item}`} hidden={mode !== item} initial={false} animate={mode === item ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }} transition={mode === item ? undefined : { duration: 0 }}>
        {item === "review" ? <ReviewForm accepting={reviewsOpen} /> : <PrivateFeedbackForm />}
      </motion.div>)}
    </div>
  </main></MotionConfig>;
}
