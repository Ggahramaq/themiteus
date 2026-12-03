"use client";

import { Translate } from "./i18n/language";

export type JourneyStage = "learn" | "understand" | "practice" | "review" | "improve";

export default function JourneyVisual({ active }: { active: JourneyStage }) {
  if (active === "learn") {
    return <div className="journey-screen">
      <div className="journey-screen-top"><span>DIM · <Translate text="Mathematics" /></span><span><Translate text="Revision Notes" /></span></div>
      <div className="review-layout">
        <div><p className="ui-kicker"><Translate text="Revision notes" /></p><h3><Translate text="Remainders" /></h3><p><Translate text="A remainder is what is left after division by a whole number." /></p><p><strong>a = b × q + r</strong></p></div>
        <div className="review-note"><span><Translate text="Worked example" /></span><b>59 = 20 × 2 + 19</b><small><Translate text="The remainder when 59 is divided by 20 is 19." /></small></div>
      </div>
    </div>;
  }

  if (active === "understand") {
    return <div className="journey-screen explanation-screen">
      <div className="journey-screen-top"><span>DIM · <Translate text="Mathematics" /></span><span><Translate text="Worked explanation" /></span></div>
      <div className="explanation-layout">
        <div><p className="ui-kicker"><Translate text="Remainders" /></p><h3><Translate text="Why is the remainder 19?" /></h3><p><Translate text="Find the largest multiple of 20 that does not exceed 59." /></p></div>
        <ol className="worked-steps"><li><span>1</span><div><b><Translate text="Find a multiple" /></b><small>20 × 2 = 40</small></div></li><li><span>2</span><div><b><Translate text="Subtract" /></b><small>59 − 40 = 19</small></div></li><li><span>3</span><div><b><Translate text="Check the remainder" /></b><small><Translate text="19 is less than 20." /></small></div></li></ol>
      </div>
    </div>;
  }

  if (active === "review") {
    return <div className="journey-screen review-screen">
      <div className="journey-screen-top"><span><Translate text="Correct your errors" /></span><span><Translate text="One question" /></span></div>
      <div className="review-layout"><div><p className="ui-kicker"><Translate text="Identify the mistake" /></p><h3>59 ÷ 20</h3><p><Translate text="An answer of 9 incorrectly subtracts 50, which is not a multiple of 20." /></p></div><div className="review-note"><span><Translate text="Correct the method" /></span><b>59 − 40 = 19</b><small><Translate text="Subtract the largest multiple of 20 below 59, then check that the remainder is less than 20." /></small></div></div>
    </div>;
  }

  if (active === "improve") {
    return <div className="journey-screen improve-screen">
      <div className="journey-screen-top"><span><Translate text="Next practice" /></span><span><Translate text="Original sample" /></span></div>
      <div className="improve-layout"><div><p className="ui-kicker"><Translate text="Take another look" /></p><h3><Translate text="Remainders" /></h3><p><Translate text="What is the remainder when 43 is divided by 20?" /></p></div><div className="improve-options"><span><b>A</b> 1</span><span className="improve-selected"><b>B</b> 3</span><span><b>C</b> 13</span><span><b>D</b> 23</span></div></div>
    </div>;
  }

  return <div className="journey-screen practice-screen">
    <div className="journey-screen-top"><span>DIM · <Translate text="Mathematics" /></span><span><Translate text="Original practice sample" /></span></div>
    <div className="practice-layout"><div><p className="ui-kicker"><Translate text="Remainders" /></p><h3><Translate text="Find the remainder when a is divided by 20:" /></h3><p>a = 7 × 8 × 9 × 10 + 3 × 4 × 5 × 6 + 59</p></div><div className="practice-options"><span><b>A</b> 9</span><span><b>B</b> 11</span><span className="improve-selected"><b>C</b> 19</span><span><b>D</b> 15</span><div className="journey-solution"><strong><Translate text="Illustrative worked solution" /></strong><p><Translate text="Both products are multiples of 20; 59 leaves a remainder of 19." /></p></div></div></div>
  </div>;
}
