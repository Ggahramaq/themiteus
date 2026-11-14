# Themiteus prep — Complete Website Specification

**Audit date:** 14 November 2026. **Scope:** the current working tree, including pre-existing uncommitted work. This is a description of the application, not a redesign or a claim about a deployed version. Source references are repository-relative, with one-based line numbers. `page` means `app/page.tsx`; `CSS` means `app/globals.css`.

**Evidence key:** **[S]** source inspection; **[B]** observed in the local development site at `http://localhost:3000`; **[I]** design interpretation; **[U]** unverified. Browser checks covered initial content, both answer outcomes, advancing, theme and reload, FAQ, mobile menu and Escape, and responsive dimensions at six widths. CSS/source analysis supports the rest; it does not prove all browser, device, assistive-technology or production behavior. Browser width measurements below used a 900px viewport height and a browser with a 15px vertical scrollbar. No screenshots were supplied. This audit did not measure production performance or run a comprehensive accessibility test.

## 1. Executive Overview

[S/B] Themiteus prep is currently a single-page exam-preparation marketing site with a self-contained, interactive two-question mathematics sample. It presents an intended approach to Digital SAT, IGCSE and A-Level and a mission of accessible preparation. The sample checks a selected answer and reveals an explanation, but is not a complete learning platform. `app/page.tsx:144–205,239–309,401–505`.

The page contains a header, hero and sample workspace, a three-part principles strip, learning journey, worked-explanation feature, exam descriptions, mission, FAQ, final CTA and footer. Theme choice persists in local storage. The desktop learning-journey preview uses scroll progress under a specific media query, while a static sequence is present in the markup. A CSS cascade means both layouts can be visible outside that media query; see chapters 15, 19 and 29.

## 2. Product Identity and Mission

[S] The site describes itself as an exam-preparation project built around clear practice and understandable reasoning, starting with an original Digital SAT-style mathematics sample (`page:184–204`). Its intended audience can reasonably be inferred as students preparing for the listed qualifications. It presents practice, understanding, review and improvement as a learning loop (`page:177–182,342–381`). The mission copy explicitly says quality preparation should not depend on what a student can afford (`page:28–31,479–490`).

User-supplied brand context says the name combines Prometheus (sharing knowledge and education) and Themis (fairness, justice and equity). [S] The current page does not explain that mythology or use those names. [I] The positioning emphasizes transparent reasoning and access rather than volume, claims of guaranteed results or competitive gamification. Neither complete exam coverage nor a particular pricing model is established by the site.

## 3. Brand Personality

[I] The design feels restrained, contemporary and academic, with a technological application preview. Large, tightly tracked headings, generous margins and subdued supporting text convey a considered, relatively premium tone; the short sentences, question sample and accessible mission make it approachable. Blue conveys an action and learning accent rather than filling every surface. The writing is calm and explicit, with modest claims and no visible testimonials or institutional endorsements. These impressions are interpretations of the code and rendered page, not stated brand guidelines.

## 4. Brand Assets and Logo System

| Asset | Actual properties and use |
|---|---|
| `public/assets/themiteus-prep-logo.png` | 2172 × 724 RGBA PNG, transparent-capable; dark-wordmark horizontal logo used on light backgrounds. `BrandLogo` uses Next `Image` with empty `alt` inside a link named “Themiteus prep home”. |
| `public/assets/themiteus-prep-logo-dark.png` | 2172 × 724 RGBA PNG, transparent-capable; light-wordmark version used on dark backgrounds and always in the navy workspace sidebar. |
| `public/assets/themiteus-favicon.svg` | 512 × 512, `viewBox="0 0 512 512"`; geometric T with top shape `#06122B` and stem `#0050FF`; SVG title and description. One favicon configured regardless of theme. |

[S] Header and footer use two overlaid images, crossfaded by root theme selector; sidebar uses the dark-background variant directly (`page:207–237,253–255,421,503`; `CSS:87–100,238–242`). Header/footer logo box is 164px wide, 142px at ≤580px; sidebar is 146px normally and 142px at ≤580px, though sidebar is hidden at that width. `sizes` says `(max-width: 580px) 142px, 164px` even for sidebar. Both header images receive `preload` when requested. The link supplies the accessible name, the image itself is decorative. No separate full horizontal vector logo or alternate themed favicon is present in the inspected tree. PNG antialiasing contains many pixel colors; exact fills cannot be inferred solely from CSS. The favicon is the only separate geometric T asset.

## 5. Complete Light Color Palette

The token table below shows declarations, not an assertion that every token is used. Main light body is `--surface` (white), while the hero, feature and CTA use `--background`. Dark-only tokens have no light declaration. `CSS:1–17,23–30,764–785`.

| Token | Light | Dark | Semantic role / observed usage |
|---|---|---|---|
| `--background` | `#f6f8fc` | `#0c111b` | hero, feature, final CTA; dark body |
| `--background-secondary` | undeclared | `#111826` | dark section, header, footer, preview surfaces |
| `--surface` | `#ffffff` | `#172132` | light body/principles; dark workspace and preview card |
| `--surface-subtle` | `#fafbfd` | `#1e2a3c` | declared; no other CSS use found |
| `--surface-elevated` | undeclared | `#1e2a3c` | dark answer and preview options |
| `--surface-hover` | undeclared | `#243247` | dark explanation step number background |
| `--surface-accent` | `#edf1ff` | `#202d57` | equation and worked-step accents |
| `--ink` | `#111827` | `#f5f7fb` | body, active labels, dark headings |
| `--ink-soft` | `#4e596b` | `#aebad0` | supporting paragraphs and dark secondary text |
| `--muted` | `#717b8c` | `#aebad0` | dark metadata; light declaration has no CSS consumer |
| `--brand` | `#3455e8` | `#3c5ceb` | primary action, progress, active marker |
| `--brand-deep` | `#2946cd` | `#3150d3` | action hover |
| `--accent` | undeclared | `#a9bcff` | dark labels, links, focus and active markers |
| `--border` | `#e3e7ee` | `#293548` | dividers and edges |
| `--border-strong` | `#cdd5e0` | `#39485e` | dark card and option edges; light token has no CSS consumer |
| `--navy` | `#182238` | `#111826` | sidebar and light header CTA |
| `--success` | `#16794a` | `#5ed3a3` | declared light token unused; dark correct border/symbol |
| `--error` | `#c53a47` | `#ff7c88` | declared light token unused; dark incorrect border/symbol |

Other significant light values: heading `#101624`, section label `#596bb7`, text link `#313d53`, white-on-navy header CTA hover `#27344b`; selected/hover choice border `#7890ed` on `#f6f8ff`; correct `#79b393` on `#f2fbf5`, incorrect `#d58c98` on `#fff7f7`; disabled sample action `#cdd6f7` with `#f9faff` text; focus ring `#9aa9ff`; mission `#eef2ff`. There is no explicit active/pressed color, warning color, form error message or semantic warning UI. The page contains many literal colors in addition to tokens: Appendix A is a complete literal inventory with line references. `CSS:40–43,113–128,146–162,343–393,606–612`.

## 6. Complete Dark Color Palette

[S/B] Root `data-theme="dark"` enables `color-scheme: dark` and the right column in chapter 5. The dark page layers `#0c111b` canvas, `#111826` header/sidebar/secondary surfaces, `#172132` workspace and card surfaces, `#1e2a3c` elevated options, `#243247` small step backgrounds, and `#202d57` selected/accent surfaces. Mission uses `#151f32`. Most headings are `#f5f7fb`, supporting text `#aebad0`, boundaries `#293548`/`#39485e`; accent `#a9bcff`, primary `#3c5ceb`, hover `#3150d3`. Selection border is `#91a9ff`; correct is `#183b35` / `#5ed3a3`, incorrect `#472b37` / `#ff7c88`; disabled is `#34445e` / `#c0ccdf`. `CSS:764–856`.

[I] Contrast between closely related surfaces, thin edges and modest shadow creates depth. Saturated blue is concentrated on actions and chosen states. The only explicit gradient is the light journey preview's `linear-gradient(180deg, #f5f8fd 0%, #edf2fa 100%)`; dark overrides it with solid `#111826` (`CSS:502–508,836–838`). There are no explicit text-selection styling rules.

### Representative contrast calculations

Calculated using WCAG relative luminance for opaque specified color pairs; these are mathematical approximations, not a full conformance audit. Actual compositing, font rendering and state may change perceived contrast. Disabled controls are generally exempt from minimum text contrast requirements.

| Foreground / background | Ratio |
|---|---:|
| `#111827` / `#ffffff` | 17.74:1 |
| `#4e596b` / `#f6f8fc` | 6.66:1 |
| `#ffffff` / `#3455e8` | 5.82:1 |
| `#f5f7fb` / `#0c111b` | 17.61:1 |
| `#aebad0` / `#172132` | 8.26:1 |
| `#ffffff` / `#3c5ceb` | 5.35:1 |
| disabled `#f9faff` / `#cdd6f7` | 1.38:1 |

## 7. Typography System

[S] `app/layout.tsx:5–10` uses `next/font/local` to load `app/fonts/geist-latin.woff2`, exposes `--font-geist`, specifies weight `400` and `display: swap`. Body is `var(--font-geist), Arial, sans-serif`, with `-webkit-font-smoothing: antialiased` and `text-rendering: optimizeLegibility` (`CSS:23–30`). CSS requests weights from 515 to 650; the font registration advertises only 400, so actual weight matching/synthesis depends on the browser and font data; no other font face is configured. No separate numeral family, uppercase transformation, explicit variable axis settings or `text-wrap: balance` exists. The hero inserts a deliberate `<br>` after “practice.” and wraps each animated word in an inline-block span.

| Element | Size | Weight; line height; tracking | Responsive/source |
|---|---|---|---|
| Hero h1 | `clamp(3.35rem,5vw,4.45rem)` | 515; 1.015; `-.067em` | ≤820: `clamp(3rem,8vw,4rem)`; ≤580: `clamp(2.65rem,12.2vw,3.5rem)`, `-.073em`; `CSS:154–162,681–682,704` |
| Hero summary | 17px | normal; 1.58; `-.02em` | ≤580 15px; max-width 580px, then 570px; `CSS:166–173,683,705` |
| Section h2 / final h2 | `clamp(2.35rem,3.8vw,3.55rem)` | 520; 1.05; `-.065em` | ≤580 `clamp(2.2rem,10vw,2.8rem)`; `CSS:459–466,727` |
| Context/section labels | 12px | 630; inherited line-height; `-.01em` | ≤580 11px; `CSS:146–152,703` |
| Main section paragraphs | 16px | normal; 1.6–1.72 by section; normal tracking | ≤580 generally 15px; `CSS:470,556,592,612,644,728` |
| Workspace heading | 25px | 570; 1.1; `-.052em` | ≤580 22px; `CSS:304–311,713` |
| Question legend | 19px | 590; 1.36; `-.035em` | ≤580 17px; `CSS:329–337,717` |
| Preview h3 | 23px | 570; 1.2; `-.05em` | ≤580 19px; `CSS:512,737` |
| Feature illustration h3 | 25px | 570; inherited line-height; `-.052em` | ≤580 22px; `CSS:568,739` |
| Exam h3 | 19px | 570; inherited; `-.04em` | ≤580 18px; `CSS:600,742` |
| Journey stage | 22px title, 13px number, 12px description | 530 title, 650 number; description 1.5; title `-.045em` | ≤820 title 16px, ≤580 14px; `CSS:494–500,690,732` |
| FAQ button | 16px | 540; inherited; normal tracking | ≤580 15px; `CSS:626,743` |
| Nav / header CTA | 13px / 12px | 520 / 620; inherited | `CSS:104–109,113–126` |
| Main CTA / text link | 14px | 620 / 600; inherited | `CSS:189–213` |
| Interface, metadata, footer | 8–14px depending on role | typically 400–650, often inherited line-height | Exact declarations: `CSS:244–423,506–544,564–584,602–604,626–660` |

[I] Negative tracking and fluid large headings create a compact editorial hierarchy, while labels and interface text use small sizes. Body and section paragraphs have moderate line lengths and 1.58–1.72 line heights.

## 8. Layout, Grid, and Spacing

[S] `.shell` is `width: min(100% - 80px, 1200px)` centered; ≤1060 it is `min(100% - 56px, 1200px)` and ≤580 `calc(100% - 40px)` (`CSS:58,664–665,698–699`). Thus nominal gutters are 40, 28 or 20px; browser scrollbar affects the available layout width. Header is a 70px three-column grid, 65px with two columns at ≤820. It is `position: relative`, not sticky. Hero is centered, intro top padding 102px, h1 margin 17px, summary margin 24px, action margin 30px, then preview padding 60px top and 74px bottom. Workspace uses a 174px sidebar plus flexible content, then 1.15fr/.85fr question/explanation columns. `CSS:60–75,132–144,154–179,215–225,319–325`.

The rhythm is spacious rather than derived from a formal token scale: journey 132px/138px vertical padding, feature 117px, exams 136px, mission 115px, FAQ 134px, final 119px/124px. Desktop section grids use gaps 92–150px; ≤1060 reduces them and ≤820 stacks major grids (`CSS:434–440,550–552,586–588,606–608,616,638,664–695`). At ≤580 these section paddings mostly fall to approximately 81–89px. Explicit flex/grid values and irregular individual spacing show no centralized spacing token system.

## 9. Component Design System

[S] Edges are mostly 1px solid borders; rounded controls and panels use moderate radii. Header action is ≥38px high / 8px radius; primary buttons ≥48px / 9px; sample button ≥45px / 7px; answer choices ≥48px / 7px (44px minimum on small screens). Workspace has 18px radius, 12px mobile, 1px `#dce2ec`, shadow `0 25px 44px rgba(35,48,78,.12)`. Journey frame has 18px radius, `0 18px 38px rgba(51,72,115,.08)`; its inner white card 14px, `0 15px 25px rgba(48,65,98,.08)`. Feature card uses 15px radius and `0 16px 30px rgba(30,43,67,.06)`; dark overrides use black shadows. A 3px focus outline is offset 3px; selected, correct and incorrect choice styling is detailed in chapters 5–6. Icon sun/moon are 15px with 1.8 stroke, within a 64×44 switch, 60×32 track and 24px thumb. `CSS:40–43,76–85,113–128,189–206,217–225,343–393,502–508,562,806–820`.

## 10. Complete Route Inventory

| Route or fragment | Source / purpose | Status and destinations |
|---|---|---|
| `/` | `app/page.tsx`, inside `app/layout.tsx` | Single landing page, client component; no auth required. |
| `#top`, `#main`, `#sample`, `#journey`, `#exams`, `#mission`, `#faq` | IDs in `page:252,356,386,417–427,468–479` | Same-document anchors; `#main` is the skip destination. Not separate routes. |
| Other application routes/API handlers | None found in `app/` | No implementation found; default framework handling of unmatched paths was not separately tested. |

[S] All exam and CTA links are same-page fragments. The Digital SAT row links to `#sample`; IGCSE and A-Level rows link to `#journey`. There are no separate course routes or signup destinations (`page:476,503`). No auth guard exists in the inspected app.

## 11. Landing Page Structure

[S/B] Exact order: header → hero introduction → interactive workspace within hero → three-column principles strip → learning journey → worked-explanation feature → exam paths → mission → FAQ → final CTA → footer. See the detailed inventory below and exact copy in chapter 13. Layout uses a single `Home` component and nested functions in `page.tsx`, rather than separate section files.

## 12. Section-by-Section Breakdown

### Header

[S/B] Left logo, centered desktop links “Exams”, “How it works”, “Our mission”; right theme switch and “Try a question”. Header has translucent white background, subtle bottom border; dark is solid `#111826`. Desktop nav gap is 30px. Mobile ≤820 hides desktop nav and header CTA; shows “Menu” / “Close”, theme switch, and absolute dropdown containing the same three links plus “Try a question”. Links close it; Escape closes it; no outside-click handler or focus trap is present. Header is not sticky. `page:401–426`; `CSS:60–130,674–680`.

### Hero and interactive practice workspace

[S/B] Context “Digital SAT, IGCSE and A-Level”; h1 “Exam practice. Made clear.” is explicitly split across two lines; a 19-word summary and links “Try a question” and “See how it works” follow. On desktop it is centered above the full-width product frame; on mobile the introduction aligns left and actions stack. The preview is interactive, not a screenshot (`page:428–446`; `CSS:132–225`).

Workspace has dark sidebar with logo, “Your preparation”, three anchor links and a short note; right content has Digital SAT / Mathematics top bar, current topic, heading, 1-of-2 progress bar, question fieldset, four radios and explanation aside. Select enables “Check answer”; submit disables the choices, highlights the correct option and any chosen incorrect option, and updates the polite live explanation. “Continue to another question” moves cyclically between two local records and resets selection/submission. First correct choice is B 3; second B 80. No score, randomization, network request or persistent progress exists. The sidebar hides ≤580; question and explanation stack ≤1060; options stack ≤580 (`page:144–175,239–309`; `CSS:217–425,664–667,698–720`).

### Principles strip

[S] Three equally sized cells separated by vertical rules on desktop contain “Original practice sample”, “Step-by-step reasoning”, “Preparation with purpose”; at ≤580 they stack with horizontal rules. Words reveal sequentially at mount even if below the initial viewport (`page:12–19,104–107,447–454`; `CSS:426–432,721–723`).

### Learning journey

[S] “A clearer practice loop” and “Build understanding into every attempt.” introduce a four-stage visual story. Each stage has a number, title, description and illustrative preview; stages are not clickable buttons. At eligible desktop dimensions a tall track holds a sticky centered section with left stage list, moving blue highlight and right changing preview. A separate accessible static list contains all four stages; it is visually clipped in eligible desktop conditions. In other conditions both static and scroll layouts may appear because `.journey-layout` wins over the earlier `.journey-scroll-layout { display:none }` declaration. The visual animated layout is `aria-hidden`; static list remains exposed. At mobile the strip may horizontally overflow inside itself. `page:177–182,311–381`; `CSS:434–455,472–548,674–691,729–737,757–762`. Full text and scroll mechanics are in chapters 13 and 15.

### Explanation feature

[S] Pale canvas, two-column layout with left label, heading, paragraph and “Try the explanation” anchor, right static card showing three steps of `3(2x - 1) = 15`. The card is a demonstration, not a second interactive exercise. The feature uses viewport-triggered word and card reveals. Stacks ≤820, card body ≤580 (`page:20–24,456–467`; `CSS:550–584,692–694,738–739`).

### Exams

[S] White background in light mode and secondary dark background; left introduction and three right-hand divider-separated rows. Digital SAT “Math and Reading & Writing” links to the mathematics sample. IGCSE “Subject-led preparation” and A-Level “Deeper understanding” link to the approach, not course content. No explicit availability badges or independent subject catalogs are rendered. The rows stack at ≤580. Viewport reveal occurs once (`page:25–27,468–478`; `CSS:586–604,740–742`).

### Mission

[S] Light lavender `#eef2ff`, dark `#151f32`; heading left and mission paragraph/link right, desktop 1.15fr/.85fr with 150px gap; stacked ≤820. “Start with the sample” links to `#sample`. Animated words reveal on entry (`page:28–31,479–491`; `CSS:606–614,670,692,726`).

### FAQ

[S/B] Five numbered-by-position questions (no visible numbers) in bordered rows. The first is initially open. Each heading contains a native button with `aria-expanded` and `aria-controls`; selecting a different question closes the previous one; selecting the open one closes it. Answer containers use `aria-hidden` and animate grid height. The ± icon is decorative. Stacked intro/list ≤820. Exact questions and answers are in chapter 13. `page:184–205,384–399`; `CSS:616–636,743–744`.

### Final CTA and footer

[S] Centered pale final CTA uses “A place to begin”, “Start with one good question.”, a short summary and one “Try a question” link. Footer contains themed logo and tagline, three link groups (Preparation, Platform, About), copyright “© Themiteus prep” without year, and “Back to top”. No social or legal links are present. Footer main grid stacks ≤820; links become two columns ≤580, and footer bottom stacks. `page:493–503`; `CSS:638–660,695,745–749`.

## 13. Complete Copywriting Inventory

The following reproduces application-authored visible text and accessible labels. Repeated identical links are grouped; CSS-generated check/cross symbols are mentioned separately. Source is `page:8–42,139–205,207–237,239–340,356–503` and `theme-toggle.tsx:40–41`. Text inside preview stages is illustrative, not an independent data source.

### Metadata and global accessibility

- Title: `Themiteus prep | Exam preparation made accessible`
- Description: `Clear, thoughtful preparation for Digital SAT, IGCSE and A-Level.`
- `Skip to content`; logo link accessible name `Themiteus prep home`; navigation names `Main navigation`, `Mobile navigation`, `Sample workspace navigation`; theme switch accessible name `Dark mode`.
- Workspace accessible name `Interactive Digital SAT practice sample`; progress accessible name template `Question ${questionIndex + 1} of ${questions.length}`. Radio accessible name template `${letter} ${option}` plus `, correct answer` or `, incorrect answer` after checking where applicable. Worked feature accessible label `Worked explanation example`.

### Header and hero

- Navigation: `Exams`; `How it works`; `Our mission`; `Try a question`; mobile `Menu` / `Close`.
- Context: `Digital SAT, IGCSE and A-Level`.
- Heading: `Exam practice. Made clear.`
- Summary: `A more deliberate way to prepare for the exams ahead, starting with a question you can try right now.`
- Actions: `Try a question`; `See how it works`.

### Workspace, all states

- Sidebar: `Your preparation`; `Practice`; `How it works`; `Exams`; `Take a question at a time. Keep the reasoning with you.`
- Bar and heading: `Digital SAT`; `Mathematics`; `Interactive sample`; topic varies below; `One question, fully understood.`; progress `${questionIndex + 1} of ${questions.length}`; `Multiple choice`; `Choose the answer that best completes the question.`
- Unanswered: `Check answer` (disabled until selected); `After you answer`; `Make the connection.`; `Check your answer to reveal the method in clear, manageable steps.`
- Checked: `Continue to another question`; `Your review`; correct `You found it.` or incorrect `Here is the reasoning.` Dark theme additionally paints `✓` and `×` after appropriate options through CSS.
- Question 1: `Algebra foundations`; `If 3(2x - 1) = 15, what is the value of x?`; `A 2`, `B 3`, `C 4`, `D 6`; equation `6x - 3 = 15`; steps `Expand the bracket.`, `Add 3 to both sides.`, `Divide both sides by 6.`; `The value of x is 3. Each step keeps the equation balanced.`
- Question 2: `Percentages`; `25% of a number is 20. What is the number?`; `A 60`, `B 80`, `C 100`, `D 125`; equation `0.25 × n = 20`; steps `Recognise 25% as one quarter.`, `Multiply 20 by 4.`, `Check that one quarter of 80 is 20.`; `The number is 80. Working backward turns the percentage into a familiar fraction.`

### Principles and journey

- Principles: `Original practice sample`; `Step-by-step reasoning`; `Preparation with purpose`.
- Intro: `A clearer practice loop`; `Build understanding into every attempt.`; `Good preparation has a rhythm. Try the question, see the method, return to the idea, then carry it into the next attempt.`
- `01` `Practise` — `Make your own call first.` Preview: `Digital SAT · Mathematics`; `Question 1 of 2`; `Algebra foundations`; `If 3(2x - 1) = 15, what is x?`; `Choose the answer that best completes the question.`; `A 2`, `B 3`, `C 4`, `D 6`.
- `02` `Understand` — `See the reasoning, step by step.` Preview: `Digital SAT · Mathematics`; `Worked explanation`; `Linear equations`; `Why does x equal 3?`; `Start with the same expression from the question, then change only one thing at a time.`; `1 Expand the bracket` / `3(2x - 1) becomes 6x - 3.`; `2 Keep the equation balanced` / `Add 3 to both sides.`; `3 Isolate x` / `Divide both sides by 6.`
- `03` `Review` — `Notice the idea worth returning to.` Preview: `Sample reflection`; `One question`; `Return to the idea`; `Linear equations`; `When an equation has brackets, begin by expanding before moving terms across the equals sign.`; `Remember`; `Do the same operation on both sides.`; `This keeps the equation balanced.`
- `04` `Improve` — `Take a clearer next attempt.` Preview: `Next practice`; `Original sample`; `Take another look`; `Percentages`; `25% of a number is 20. What is the number?`; `A 60`, `B 80`, `C 100`, `D 125`.

### Explanation feature

- `The explanation is part of the practice`; `Know the step, not only the answer.`
- `When you are finished with a question, the useful part is often the reasoning that stays with you. Themiteus prep keeps that reasoning close and readable.`
- `Try the explanation`; `Sample explanation`; `Linear equations`; `A balanced equation`; `3(2x - 1) = 15`; `One small, clear step at a time.`
- `01` `Expand the bracket` `6x - 3 = 15`; `02` `Add 3 to both sides` `6x = 18`; `03` `Divide by 6` `x = 3`.

### Exam section

- `Built around what comes next`; `Choose the exam you are working towards.`
- `Themiteus prep is being shaped around internationally recognised qualifications, beginning with a focused sample of the learning experience.`
- `Digital SAT`; `Math and Reading & Writing`; `Start with the interactive mathematics sample and see the learning approach in action.`; `Try the sample`.
- `IGCSE`; `Subject-led preparation`; `A considered path for building core knowledge and confident problem-solving.`; `See the approach`.
- `A-Level`; `Deeper understanding`; `A calm, step-by-step approach for the more demanding work ahead.`; `See the approach`.

### Mission

- `Why Themiteus prep exists`; `Good preparation should be within reach.`
- `We believe that the quality of a student's preparation should not depend on what they can afford. Themiteus prep is being built to make serious, thoughtful study more accessible.`
- `Start with the sample`.

### FAQ

- `Questions, answered`; `Questions about Themiteus prep.`
- `What is Themiteus prep?` — `Themiteus prep is an exam-preparation project built around clear practice and understandable reasoning. This site currently includes a Digital SAT-style sample question.`
- `Which exams is Themiteus prep designed for?` — `Themiteus prep is being shaped around Digital SAT, IGCSE and A-Level preparation. The interactive sample on this page demonstrates the approach through an original mathematics question.`
- `Do I need an account to try the sample?` — `No. The sample question on this page is available straight away, so you can experience the practice and explanation flow without signing in.`
- `How do the explanations work?` — `After you choose an answer and check it, the sample reveals the working in short, ordered steps. The aim is to make the method easier to recognise on the next question.`
- `Is Themiteus prep affiliated with examination boards?` — `No examination-board affiliation is represented on this site. The sample question is original and is provided to illustrate the learning approach.`

### Final CTA and footer

- `A place to begin`; `Start with one good question.`; `Take the sample, follow the reasoning, and see whether the approach works for you.`; `Try a question`.
- `Thoughtful preparation for the exams that matter.`
- `Preparation`: `Digital SAT`, `IGCSE`, `A-Level`.
- `Platform`: `Try a question`, `How it works`, `Questions`.
- `About`: `Our mission`, `Themiteus prep`.
- `© Themiteus prep`; `Back to top`.

There are no input placeholders, user-entered form fields, loading messages, network errors or empty-state messages in the inspected app. The initial disabled action and correct/incorrect feedback are the applicable state messages.

### Copy style

[I] Copy uses short sentences, direct verbs, modest claims and a calm, thoughtful tone; it focuses on method and access rather than urgency. British spellings include `Practise`, `recognised` and `Recognise`, while `Practice` is used as a noun/navigation label and `Math` appears in the SAT exam row. Both spellings are preserved rather than normalized. The workspace preview question shortens “what is the value of x?” to “what is x?” intentionally in source.

## 14. All Animations and Motion Specifications

[S] Framer Motion is used for word reveals, viewport reveals and animated journey preview; other interaction transitions are CSS. Shared ease is cubic Bézier `[0.22, 1, 0.36, 1]` (`page:5–8`). Times below are seconds and relative to the relevant animation trigger; they are source-derived scheduling, not measured frames. Animation and layout may be affected by browser timing.

| Animation | Trigger and initial → final | Timing/source |
|---|---|---|
| Hero heading | Mount; each word opacity 0→1, blur 10px→0, y 16→0 | 0.7s each, stagger 0.12s; `page:44–52,431–435` |
| Hero summary | Mount; word opacity 0→1, blur 6px→0, y 10→0 | Starts 0.8/1.7 ≈ 0.471s; stagger .035s; .4s each; `page:14,18–19,54–57,69–72,436–438` |
| Hero action group | Mount; both links as one parent, opacity 0→1, blur 8px→0, y 14→0 | delay ≈ .941s; .6s; `page:16,99–102,439–442` |
| Principle words | Mount, same word states as summary | starts ≈1.041s plus .035s per preceding word; .035s stagger and .4s duration; `page:12–19,104–107,447–454` |
| Feature/exam/mission text | Once, when 20% of section enters viewport; word states as summary | heading and label stagger .035s, .4s each; feature/exam paragraph delay .1s; mission paragraph delay .345s. Feature link delay 1.01s; mission link `.345 + word count × .035`. `page:20–31,41–42,59–77,109–127,456–491` |
| Feature card and exam rows | Same viewport trigger; opacity 0→1, blur 6→0, y 10→0 | delay .895s; duration .4s; `page:119–127` |
| FAQ title/label | Once at 20% visibility; heading word variants | .12s stagger, .7s, blur 10px/y16; `page:44–52,384–391` |
| FAQ rows | Same viewport trigger; opacity 0→1, blur 8→0, y14→0 | initial delay ≈.471s, stagger .12s, each .6s; `page:129–137,392–397` |
| Final title/label | Once at 20% visibility; opacity 0→1, blur 8→0, y13→0 | .075s stagger, .55s each; `page:37–40,79–87,493–500` |
| Final summary/button | Same trigger; summary uses standard paragraph word state; button opacity 0→1, blur 8→0, y14→0 | summary delay .425s, .035s stagger, .4s each; button delay .8525s, duration .6s. `page:37–40,89–97` |
| Journey preview | Active stage changes; entering opacity 0→1, blur 5→0, y10→0; exit opacity 1→0, blur 0→5, y0→-10 | .4s shared ease; `AnimatePresence` `mode="sync"`, `initial={false}`; reverse scroll also changes stages but each incoming/outgoing animation keeps the same directions. `page:342–370` |
| Journey marker | Active index changes; translated by active index × own height | .4s shared Bézier; label colors .4s; `CSS:442–451` |
| Answer progress | Question changes, bar width 50% / 100% | width .2s ease; `CSS:313–317` |
| FAQ accordion | Open/close grid rows 0fr ↔ 1fr | .22s ease; `CSS:630–636` |
| Theme | Toggle root selectors and thumb / logos | 260ms theme colors and logo opacity; thumb normally .22s ease-in-out, temporarily overridden to 260ms by theme-switching; see chapter 16. `CSS:76–100,787–793` |
| Hover/focus | Buttons rise 1px, change background; links change color; options change border/background; sidebar links change color | Most .18s ease; journey state .2s ease outside special scroll rules. Focus is an outline, not a timed animation. `CSS:104–128,189–213,251–261,343–357,476–492` |
| Anchor scroll | Browser follows fragment | `scroll-behavior: smooth`; workspace `scroll-margin-top:20px`; reduced-motion sets auto. `CSS:21,225,752–755` |

### Hero timeline

| Relative start | End | Event |
|---:|---:|---|
| 0.000 | 0.700 | `Exam` |
| 0.120 | 0.820 | `practice.` |
| 0.240 | 0.940 | `Made` |
| 0.360 | 1.060 | `clear.` |
| ≈0.471 | ≈1.501 | 19-word summary: last word starts ≈1.101; overlap with headline |
| ≈0.941 | ≈1.541 | Both hero actions reveal together |
| ≈1.041 | ≈1.721 | Nine principle words across three phrases; last starts ≈1.321 |

[S] The context label and workspace have no corresponding entrance motion in this code. Word variants do not loop. In-view reveals use `once:true`; scrolling back does not intentionally replay them. CSS `prefers-reduced-motion` forces key reveal elements visible without blur/transform and disables CSS transitions/animations; it does not configure Framer Motion's global reduced-motion setting, and the journey `motion.div` is not included in the explicit forced-visibility selector. Thus complete suppression of all JavaScript-driven motion is not established (`CSS:181–187,752–755,859–861`).

## 15. Scroll-Driven Interactions

[S] `useScroll({ target: trackRef, offset: ["start start", "end end"] })` produces progress from track start aligned to viewport start to track end aligned to viewport end. The change listener calculates `min(3,max(0,floor(progress*4)))`, uses a ref to avoid redundant React updates, then updates active stage. Thresholds are 0, .25, .5 and .75; backwards scroll reverses stage order. `page:342–354`.

```text
track progress: 0          .25          .50          .75          1
                | Practise | Understand | Review     | Improve    |
```

At width ≥821px, height ≥760px and `prefers-reduced-motion: no-preference`, `CSS:442–455` sets track height `340vh`, native sticky child `top:0`, min-height `100vh`, centered content and 40px vertical padding. The scrollable span is approximately `240vh` when the sticky section fits, so each quarter corresponds to roughly 60vh of scroll. The header is not sticky; it does not set an offset. Native sticky behavior releases at the track boundary. Active highlight is an absolutely positioned pseudo-element height 25% of list; transform is `translateY(calc(var(--journey-active) * 100%))`. Preview uses overlapping grid layers, synchronized enter/exit `.4s`. Static list is visually clipped, but remains the accessible content; visual stage list and preview are `aria-hidden=true`.

Outside that media query, sticky and `340vh` are absent, and the static list is displayed. **Observed caveat:** `.journey-scroll-layout { display:none }` at `CSS:436` is overridden by the later equally specific `.journey-layout { display:grid }` at `CSS:472`, so the animated visual layout is also displayed. [B] At 360px a horizontal four-stage strip and preview appeared above the static stages. This also affects short-height and reduced-motion layouts by the same cascade; those cases are source-inferred rather than separately tested. Scroll hooks still execute, but the special sticky scrolling treatment does not. The mobile visual stage strip is not a set of controls and its preview options are spans, not interactive answers.

## 16. Theme System and Transitions

[S/B] Default is light when no dark storage value is present. `app/layout.tsx:26–27` runs an inline head script that reads `localStorage['themiteus-theme']`; only the exact string `dark` sets `document.documentElement.dataset.theme='dark'`. Errors are caught. There is no `prefers-color-scheme` detection. Root suppresses hydration warnings; `useSyncExternalStore` uses `false` as server snapshot and reads the DOM attribute in the client. Clicking sets a temporary `theme-switching` class, switches `data-theme` between `light` and `dark`, attempts storage, emits `themiteus-theme-change`, and removes the class after 300ms. Local storage failures leave the current session usable. A `storage` listener updates another tab on matching key or storage clear; it applies light unless new value is `dark`. Same-tab updates use the custom event. `app/theme-toggle.tsx:6–41`.

`CSS:787–793` globally overrides background/color/border/shadow/fill/stroke transitions for 260ms with the shared Bézier during switching; the thumb uses ease-in-out transform and background, and logo variants crossfade opacity. The switch has sun and moon icons simultaneously, with moving thumb 28px, not icon replacement. Dark state changes CSS variables plus component-specific overrides, and swaps logo opacity. The favicon is constant. [B] Dark selection remained after reload; reload reset the sample question. Cross-tab synchronization, storage-blocked behavior and flash prevention were inspected in source but not independently tested. Existing section animation components are not keyed by theme, so toggling does not explicitly restart them. Rapid repeated clicks can leave overlapping removal timers; actual visual effect was not tested.

## 17. All Existing Functional Features

| Feature | Classification and entry | State/dependency/output/limits |
|---|---|---|
| Two-question sample | **Implemented; browser-verified** via `#sample` | Local React index, selection and checked state; radio inputs, correct/incorrect feedback, explanation and next cycle. No persistence/backend. `page:144–175,239–309`. |
| Worked reasoning | **Implemented demo; browser-verified** in sample | Question record supplies equation, three steps and explanation for either outcome. Feature/journey illustrations are static demonstrations. |
| Question progress | **Implemented demo; browser-verified** | Index drives `1 of 2`/`2 of 2` and 50%/100% width; it is position, not stored learning progress. |
| Theme switch | **Implemented; browser-verified** | DOM root, local storage, custom/storage events. Failure to store is silently caught. `theme-toggle.tsx:6–41`. |
| Anchor navigation | **Implemented; browser-observed** | Internal fragments only; no server or separate pages. |
| Mobile menu | **Implemented; browser-verified** | `menuOpen`; toggle, link click, Escape; not persisted. |
| FAQ | **Implemented; browser-verified** | `openFaq` index/null; first open, one open at a time; not persisted. |
| Scroll journey | **Partially verified** | Source defines Framer `useScroll`/React state and CSS sticky conditions. Responsive duplicate observed; precise stage thresholds not timed in browser. |
| Exam pages/courses | **Not implemented in inspected tree** | Names and descriptions are marketing content; anchors do not open courses. |
| Authentication, accounts, saved questions, dashboard, analytics, payments, AI, database | **Not found** | No source or configuration for these was identified; an external deployment or service outside this repository is unknown. |

## 18. User Journeys and Interaction States

1. **Arrival:** [B] The header, hero, call to action and initial sample exist; heading/summary/actions animate from blurred offset to clear. Choose an anchor to move within the page. [S] No authentication is requested.
2. **Exam selection:** [S] “Exams” moves to descriptions; Digital SAT “Try the sample” goes to sample; IGCSE/A-Level “See the approach” goes to journey. There is no enrollment or exam selection state.
3. **Sample:** [B] Initially no answer and button disabled. Choose an option, then check. Incorrect selection marks it and the correct option, shows “Here is the reasoning.” Correct selection shows “You found it.” Both show the same explanation. Continue advances to the second question, clears state and disables check again. [S] After second, modulo wraps to first. No backward button or persisted score.
4. **Theme:** [B] Toggle applies dark and survives reload; switch again returns to light. [S] Logo, surfaces and state colors change; the page and favicon remain the same.
5. **Journey:** [S] Eligible desktop scrolling advances through quarters; backward scroll returns to earlier stages. Mobile/static stages read sequentially, with the additional visual strip caused by the cascade. [U] Full reverse scroll behavior was not browser-tested.
6. **Mobile:** [B] Menu reveals anchor links and Escape closes it; workspace sidebar is hidden at 390px, choices are a single column. FAQ uses the same controls. No touch-device or screen-reader testing was performed.

## 19. Responsive Design

[S] Breakpoints are handwritten CSS, not Tailwind utility breakpoints: max-width 1060, 820, 580px; journey sticky media query min-width 821px, min-height 760px, no-preference motion; reduced-motion queries. No container query, JavaScript viewport detection or responsive image component beyond Next Image `sizes` was found. Mobile font sizes are fluid clamps. The following browser observations used height 900px; CSS layout width excluded the 15px scrollbar, so listed `.shell` differs from nominal math. `CSS:442–455,664–762`.

| Requested width | Browser-observed shell / h1 | Navigation, workspace, journey, footer |
|---:|---|---|
| 1440 | 1200px / 71.2px | Desktop nav; sidebar; two answer columns and two workspace body columns; sticky journey eligible; three footer link columns. |
| 1280 | 1185px / 64px | Same arrangement; sticky journey eligible. |
| 1024 | 953px / 53.6px | Desktop nav/sidebar; question and explanation stack at ≤1060, answers remain two columns; sticky eligible; reduced section gaps. |
| 768 | 697px / 61.44px | Mobile menu, left hero, sidebar still visible, answers two columns; major sections and footer brand stack; journey static list plus unintended visual layout. |
| 390 | 335px / 47.58px | Menu; sidebar hidden; one answer column; feature card and preview interiors stack; footer links two columns; journey strip horizontally scrolls. |
| 360 | 305px / 43.92px | Same as 390; [B] part of fourth journey label is clipped within the horizontally scrollable strip. |

At ≤820 the hero's 8vw clamp can make text larger at 768 than at 1024; this is a real breakpoint consequence, not a measurement error. At ≤580 the three principles stack and header/logo shrink. No page-level horizontal overflow was measured at these test widths (`documentElement.scrollWidth` did not exceed available width), though the journey step strip itself scrolls horizontally. Height, zoom, translation, touch and other browser variations are unverified.

## 20. Framework and Technical Stack

[S] Next.js 16.4.3 App Router, React/React DOM 19.3.0, TypeScript 5.9.3 and plain global CSS. `app/page.tsx` is a client component (`"use client"`) using React state/effect/ref and Framer Motion 14.7.1. Root layout is a server component by default and defines metadata and the font; Next renders the page with client hydration for interaction. Exact prerendering/build output was not measured. Next Image renders logos; Lucide React 1.72.0 supplies sun/moon. `package.json`, `app/layout.tsx`, `page:1–6`.

`next.config.ts` sets `distDir` from `NEXT_BUILD_DIR` or `.next`, experimental `agentFeedback`, `cacheComponents: true`, `partialPrefetching: true`, and a Turbopack CSS rule using `@tailwindcss/turbopack`. Tailwind 4.3.3 is installed but the inspected application stylesheet uses ordinary CSS selectors and no Tailwind import or utilities; do not infer an active Tailwind design system. Scripts are `npm run dev` (`next dev`), `npm run build` (`next build --webpack`), `npm run start`, and `npm run lint`. Package-lock indicates npm; build uses Webpack explicitly, dev uses Next's configured Turbopack. No dedicated test framework, form library, client fetch library or state store is listed. A production build, lint and test suite were not run for this documentation-only assignment.

## 21. Project Directory Structure

```text
my-app/
├── AGENTS.md                  # local agent instructions
├── app/
│   ├── fonts/geist-latin.woff2 # local Latin font
│   ├── globals.css            # all application styles and themes
│   ├── layout.tsx             # document, metadata, font, theme bootstrap
│   ├── page.tsx               # landing page, data, components, motion
│   └── theme-toggle.tsx       # client-side theme switch
├── public/
│   ├── assets/
│   │   ├── themiteus-favicon.svg
│   │   ├── themiteus-prep-logo.png
│   │   └── themiteus-prep-logo-dark.png
│   ├── file.svg, globe.svg, next.svg, vercel.svg, window.svg
├── next.config.ts
├── package.json, package-lock.json
├── tsconfig.json, eslint.config.mjs, next-env.d.ts
├── README.md
└── THEMITEUS_PREP_COMPLETE_SPECIFICATION.md
```

`node_modules/`, `.next/`, Git internals and TypeScript build info are generated/dependency material and omitted. The five root `public/*.svg` files are template assets; no references to them were found in the app. The README is largely a create-next-app introduction and does not describe these product features. There is no existing `docs/` directory, hence this document is at project root. `.git` already showed modified/deleted/untracked product files before the audit; they form part of the inspected current working tree and were not intentionally changed by the audit.

## 22. Component Hierarchy

```text
RootLayout (server, font + metadata + theme bootstrap)
└─ Home (client)
   ├─ skip link + header
   │  ├─ BrandLogo [preload, darkVariant]
   │  └─ ThemeToggle (client, external DOM/store subscription)
   ├─ main
   │  ├─ hero: motion words + actions + Workspace
   │  │  └─ BrandLogo [lightOnDark]
   │  ├─ principles
   │  ├─ LearningJourney
   │  │  └─ JourneyVisual × active preview and × 4 static stages
   │  ├─ feature, exams, mission (RevealWords and motion variants)
   │  ├─ Faqs
   │  └─ final CTA (RevealWords)
   └─ footer + BrandLogo [darkVariant]
```

`BrandLogo` accepts optional `className`, `preload`, `darkVariant`, `lightOnDark`; `JourneyVisual` receives `active: JourneyStage`; `RevealWords` receives `text` and `variants`. Home owns menu state, Workspace owns its question states, LearningJourney owns active scroll state, Faqs owns open index, and ThemeToggle derives state from document attribute through a subscription. They share no central application store. Static arrays and constants are module-local. `page:139–154,207–237,239–252,311–356,384–405`; `theme-toggle.tsx:23–41`.

## 23. State Management

| State | Source / updates | Persistence and consumers |
|---|---|---|
| `questionIndex` | `Workspace`, initially 0; increment modulo 2 in `continuePractice` | In-memory; selects question and progress. |
| `selected` | `Workspace`, initially null; radio `onChange` sets option index; reset on continue | In-memory; controls checked radio, styling, check button, result. |
| `checked` | `Workspace`, initially false; check sets true; continue resets | In-memory; disables fieldset, changes button/feedback. `correct` is derived from `selected === question.answer`, not stored. |
| `active` / `activeIndexRef` | `LearningJourney`, initially practice / 0; `useScroll` listener updates on threshold change | In-memory; drives visual preview and indicator; ref prevents repeated setState. |
| `openFaq` | `Faqs`, initially 0; click index or null | In-memory; at most one open. |
| `menuOpen` | `Home`, initially false; toggle, link or Escape | In-memory; reflected in `hidden` and `aria-expanded`. |
| Theme | Root `data-theme`, local storage `themiteus-theme`; `useSyncExternalStore` derives `dark` | Persisted if storage is available; custom event and storage event notify subscribers. |

Source: `page:239–250,342–354,384–395,401–425`; `theme-toggle.tsx:6–41`. Refresh resets all component state, as observed for the sample, while stored theme remains.

## 24. Data Flows and Backend Integrations

[S] Two in-memory `Question` records have `{ topic: string, prompt: string, options: string[], answer: number, equation: string, steps: string[], explanation: string }`. A four-element `journey` array holds id, number, title, description. A five-element `faqs` array contains question and answer. Data flows directly to components via local lookup/props and no fetch. Correctness compares the zero-based selection with `answer`; client code therefore exposes the answers. `page:144–205,239–250`.

No `app/api` route, database client, server action, authentication provider, payment, analytics, external educational API, environment secret or data-fetching call was found in the application source and dependency manifest. `NEXT_BUILD_DIR` is a build-directory configuration variable, not an application secret. There are no request/response models to document. This conclusion applies to the repository inspected, not unknown hosting infrastructure.

## 25. Assets and Dependencies

### Assets

Brand assets are detailed in chapter 4. `app/fonts/geist-latin.woff2` is a 28,356-byte local font. The SVG favicon is 450 bytes; PNG logos are 282,376 and 312,242 bytes respectively. Root `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` are present but not referenced from inspected app source. There are no image screenshots or animation files in app/public. Icons are React-rendered Lucide SVGs. Browser dev overlay is a development tool, not application content.

### Installed top-level dependencies

Versions below are installed versions observed with `npm list --depth=0`; manifest ranges are in `package.json`. Extraneous platform support packages shown by npm are omitted because no direct app use was established.

| Kind | Package | Installed | Actual purpose/evidence |
|---|---|---:|---|
| Production | `next` | 16.4.3 | App Router, build, font, image and metadata; `app/layout.tsx`, `page.tsx`, config. |
| Production | `react`, `react-dom` | 19.3.0 each | UI, hooks, rendering. |
| Production | `framer-motion` | 14.7.1 | Motion variants, viewport and scroll state in `page.tsx`. |
| Production | `lucide-react` | 1.72.0 | Sun/Moon in `theme-toggle.tsx`. |
| Development | `tailwindcss`, `@tailwindcss/turbopack` | 4.3.3 each | CSS tooling configured for Turbopack; no app utility use found. |
| Development | `typescript` | 5.9.3 | TS/TSX tooling. |
| Development | `@types/node` | 20.19.43 | Node types. |
| Development | `@types/react`, `@types/react-dom` | 19.3.0 each | React type declarations. |
| Development | `eslint` | 9.39.5 | Lint script. |
| Development | `eslint-config-next` | 16.4.3 | Next lint configuration. |

## 26. SEO and Metadata

[S] `app/layout.tsx:12–24` sets exactly the title, description and SVG icon quoted in chapter 13. `html lang="en"`; one h1 is followed by workspace, journey and major section h2s; h3s describe previews, exam rows and FAQ questions, and footer groups are h2s. No explicit Open Graph, Twitter card, canonical URL, robots metadata, sitemap, structured data or social image was found in the app tree. Default framework metadata or deployment-level headers were not audited. There is no dynamic metadata per exam because there are no exam pages. `public/assets/themiteus-favicon.svg` is static and theme-independent.

## 27. Accessibility

[S/B] Positive implementation evidence: semantic `header`, `nav`, `main`, sections, `footer`, `fieldset`/`legend`, native radio/buttons, descriptive logo link and navigation labels, a skip link, `:focus-visible` styles, `aria-live="polite"` for feedback, `aria-expanded`/`aria-controls` for FAQ and menu, `role="switch"` / `aria-checked`, meaningful `lang`, and full accessible labels on word-split animated headings. A static journey list is available to assistive technology while animated duplicate is `aria-hidden`. Reduced-motion CSS provides fallback visibility and turns off CSS transitions, with limits described in chapter 14. `page:139–141,252–305,356–395,417–425`; `theme-toggle.tsx:40`; `CSS:40–56,181–187,752–755`.

Limitations: [S] light correct/incorrect answers rely visually on different border/background colors; accessible radio names add correctness, while dark also has symbols. Several text elements use 10–12px or lower in decorative previews. Menu button minimum target is not explicitly 44px. FAQ answer has `aria-hidden`, and button state/association are present, but no assistive-technology testing was done. The visually rendered duplicated scroll journey outside its intended conditions is hidden from accessibility tree, potentially causing a mismatch between visual and screen-reader content. CSS forces key reveal words visible for reduced motion but does not establish that every Framer transition is disabled. Contrast table is representative only; no full WCAG assessment, keyboard walkthrough, screen-reader audit, zoom audit, touch testing or accessibility certification was performed. Browser AX observation showed ordered-list numerals duplicated in the accessibility output for the sample (`1 1`, etc.); whether this occurs with specific screen readers requires testing.

## 28. Performance

[S] Local WOFF2 with `display: swap` avoids a remote font request but may swap after initial render. `next/image` supplies responsive image optimization and image dimensions; both themed logo variants are rendered and the header requests preload for both, so both may be loaded even though only one is visible. The two original PNG assets total roughly 595KB before any optimization. The entire page is a client component with Framer Motion and local interactive state; no lazy-loaded sections are explicitly declared. Next may split/optimize automatically, but actual bundles were not measured. Inline script applies persisted dark early to reduce a theme flash; it does not detect OS preference. Fixed image aspect dimensions help reserve image space.

Scroll progress updates the active React state only when the stage changes, via a ref guard; Framer Motion handles tracking. Blur/filter animations and simultaneous layered transitions may incur compositing cost, depending on browser and device. Sticky content and viewport observers add runtime work. CSS transitions and `prefers-reduced-motion` reduce some motion. No Lighthouse, Core Web Vitals, bundle size, network waterfall, CPU profiling, cache hit rate or production-load measurement was performed, so no numeric performance claim is warranted.

## 29. Existing Limitations and Inconsistencies

- [S/B] **Duplicated journey outside sticky conditions:** CSS source order makes `.journey-layout` display grid despite the earlier hide declaration, so the animated/aria-hidden visual appears alongside the static list at mobile widths. The 360px browser view showed a horizontal strip with a partially clipped fourth label; the strip itself scrolls. `CSS:436,472,674–691,729–730`; `page:360–379`.
- [S] **Viewport height affects behavior:** sticky story requires height ≥760px as well as width and motion preference. The feature is not universally desktop-sticky. `CSS:442`.
- [S/B] **Limited content:** only two local maths examples cycle; exam descriptions do not link to full courses. First FAQ describes “a ... sample question” although the sample contains two. `page:156–175,187,476`.
- [S] **Accessibility gaps / unverified:** reduced-motion CSS does not explicitly turn off all Framer motion; small text and targets warrant testing; correctness in light mode has no extra visible symbol. Source uses aria labels, but actual screen reader results remain unverified. `CSS:181–187,374–376,752–755,819–820`.
- [S] **Noncentralized styling:** numerous hardcoded colors, weights and spacing values coexist with tokens; light `--success`, `--error`, `--surface-subtle`, `--muted`, `--border-strong` do not have normal consumers. `CSS:1–17` and Appendix A.
- [S] **Font declaration:** only a weight of 400 is registered while CSS requests many other weights; exact rendered weights were not established. `layout.tsx:5–10`; `CSS:107,159,463`.
- [S] **Incomplete navigation patterns:** no active-page indicator, no sticky header, no outside-click handling or focus trap on the mobile menu; not all are necessarily defects. `page:401–425`; `CSS:60–66`.
- [S] **No dedicated theme-aware favicon or OS preference:** only explicit stored dark setting is restored. `layout.tsx:12–27`.
- [S] **Potential implementation details:** `aria-hidden` visual preview and static accessible content can differ in timing; progress means question position, not learner achievement; no saved practice, backend, signup or full product is present. The user-facing FAQ explicitly disclaims represented board affiliation.

## 30. Overall Design Philosophy

[I] The recognizable system combines a geometric T and wordmark, pale neutral space, dense blue accents, tightly tracked editorial headings and small, structured product-interface details. The dark theme preserves the same hierarchy with multiple slate layers. The product explanation is built around showing a sample before asking for commitment, then making reasoning visible. Sections alternate white, blue-white and lavender backgrounds, using alignment and whitespace more than heavy decoration. The mission anchors accessibility to affordability; it is an aspiration expressed on the page, not evidence of completed courses or a pricing promise.

## 31. Reconstruction Guide

This is a description of the existing implementation, including its limitations, not a recommendation to change it.

1. Use the versions and scripts in chapter 20/25; create an App Router root layout with English HTML, local Geist asset, metadata and early local-storage theme script. Render `/` as a client page and preserve the theme toggle's external-store/event mechanism.
2. Copy the exact provided logo PNGs, favicon SVG and font file; preserve image dimensions, `sizes`, decorative image alt text and named logo links. Apply the complete tokens and literal colors in chapters 5–6 and Appendix A. Preserve the single static favicon.
3. Reproduce the 1200px shell, responsive gutters, 70/65px relative header, centered two-line hero, white/navy workspace, principles, journey, feature, exams, mission, FAQ, final CTA and footer in the exact order and with copy from chapter 13. Use the detailed sizing, typography, borders, shadows and responsive rules in chapters 7–9 and 19; retain source selectors as the precise reference.
4. Store the two exact local questions, answer indices, explanations, journey records and FAQ strings. Implement state transitions exactly as in chapters 17–18 and 23; preserve answer reset and modulo loop. All links are fragments, and stage preview cards are not functional controls.
5. Recreate Framer Motion variants, per-word splitting with nonbreaking spaces, ARIA full labels, shared easing, viewport threshold/once settings and time values in chapter 14. Reproduce the `340vh` sticky track, quarter thresholds, layered transition, static list and actual cascade behavior recorded in chapter 15. Respect the current reduced-motion fallback without claiming broader behavior than implemented.
6. Implement `data-theme` variable and selector overrides, 260ms theme switching and local-storage synchronization; preserve the exact default behavior and absence of system-theme detection. Test the states and widths listed in chapter 19, and label any behavior not empirically checked.

## 32. Source File Reference Index

| System | Evidence |
|---|---|
| Runtime, scripts, packages | `package.json:1–26`; `package-lock.json`; `next.config.ts`; `tsconfig.json` |
| Metadata, font, root bootstrap | `app/layout.tsx:1–27`; `app/fonts/geist-latin.woff2` |
| Theme state | `app/theme-toggle.tsx:1–43`; `app/globals.css:76–100,764–861` |
| Tokens, global and layout | `app/globals.css:1–75,132–225,434–472,550–660,664–762` |
| Motion variants | `app/page.tsx:8–141,342–370,384–399,428–500` |
| Questions, sample and states | `app/page.tsx:144–175,239–309`; `app/globals.css:217–425` |
| Journey, content and behavior | `app/page.tsx:177–182,311–381`; `app/globals.css:434–548,674–737,757–762` |
| FAQ, page sections and footer | `app/page.tsx:184–205,384–503`; `app/globals.css:550–660` |
| Brand | `public/assets/themiteus-favicon.svg`; two `public/assets/themiteus-prep-logo*.png`; `app/page.tsx:207–237`; `app/globals.css:87–100` |
| Local framework conventions | `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md` |
| Browser observations | Local development site at `http://localhost:3000`, tested at six widths, sample states, theme persistence, FAQ and menu. No production deployment or supplied screenshots. |

## Appendix A — Literal CSS Color Inventory

The table lists every distinct literal hex or RGB/RGBA expression found in `app/globals.css`, with declaration line numbers. Short `#fff` is preserved as written; occurrences include overrides, shadows and values also declared as tokens. These are source literals, not necessarily distinct visible colors or all combinations after alpha compositing. Consult the referenced line for exact selector and semantic use; chapter 5 maps central tokens and principal state colors.

| Literal | CSS lines |
|---|---|
| `#f6f8fc` | 3 |
| `#ffffff` | 4 |
| `#fafbfd` | 5 |
| `#edf1ff` | 6 |
| `#111827` | 7, 461 |
| `#4e596b` | 8 |
| `#717b8c` | 9 |
| `#3455e8` | 10, 80 |
| `#2946cd` | 11 |
| `#e3e7ee` | 12 |
| `#cdd5e0` | 13 |
| `#182238` | 14, 306, 332, 512 |
| `#16794a` | 15 |
| `#c53a47` | 16 |
| `#9aa9ff` | 41 |
| `#fff` | 52, 78, 122, 204, 223, 261, 266, 385, 508, 562, 586, 648, 679, 801, 816 |
| `rgba(227, 231, 238, .9)` | 64 |
| `rgba(255, 255, 255, .94)` | 65 |
| `#d9dfe8` | 77 |
| `#eef1f5` | 77, 421 |
| `rgba(16, 24, 40, .16)` | 78 |
| `#778395` | 81 |
| `#1e2a3c` | 82, 770, 771 |
| `#39485e` | 82, 83, 781, 812 |
| `#aebad0` | 84, 775, 776, 808, 829, 852 |
| `#dce6ff` | 85 |
| `#4e586a` | 105 |
| `#27344b` | 128 |
| `#596bb7` | 148 |
| `#101624` | 157 |
| `#313d53` | 209 |
| `#dce2ec` | 221 |
| `rgba(35, 48, 78, .12)` | 224 |
| `#c8d0e1` | 235 |
| `#8591a9` | 247 |
| `#aeb9cd` | 256 |
| `#85a0ff` | 264 |
| `rgba(173, 193, 255, .12)` | 265 |
| `#344057` | 272 |
| `#93a0b4` | 274 |
| `#7c8798` | 287, 506 |
| `#3c4659` | 293 |
| `#5b6dbe` | 302 |
| `#788395` | 313 |
| `#e6eaf1` | 315 |
| `#7b8798` | 339 |
| `#d7dde7` | 348 |
| `#2c374b` | 351 |
| `#7890ed` | 357 |
| `#f6f8ff` | 357 |
| `#cbd3df` | 366 |
| `#718095` | 368 |
| `#79b393` | 374 |
| `#f2fbf5` | 374 |
| `#d58c98` | 376 |
| `#fff7f7` | 376 |
| `#cdd6f7` | 393 |
| `#f9faff` | 393 |
| `#1e293a` | 399 |
| `#687486` | 405, 448, 514, 602 |
| `#3554d8` | 407 |
| `#edf0f4` | 411, 680 |
| `#5c687a` | 411 |
| `#728093` | 422 |
| `#596475` | 430 |
| `#f5f7ff` | 447, 492, 548, 760 |
| `#7382bf` | 450 |
| `#a0a8b4` | 485 |
| `#fafbfe` | 490 |
| `#596477` | 490 |
| `#bdc7fa` | 494 |
| `#d7dfeb` | 502 |
| `#f1f5fc` | 502 |
| `rgba(51, 72, 115, .08)` | 502 |
| `#f5f8fd` | 504 |
| `#edf2fa` | 504 |
| `rgba(48, 65, 98, .08)` | 508 |
| `#dce2eb` | 518 |
| `#3b4658` | 518 |
| `#cbd3e0` | 520 |
| `#768398` | 520 |
| `#e9edf3` | 526 |
| `#283448` | 532 |
| `#7a8697` | 534 |
| `#eff3ff` | 538 |
| `#5f70bc` | 540 |
| `#273a7b` | 542 |
| `#6979ac` | 544 |
| `#8196ef` | 548 |
| `#dce2ea` | 562 |
| `rgba(30, 43, 67, .06)` | 562 |
| `#758095` | 564 |
| `#1b2638` | 568 |
| `#748093` | 570, 658 |
| `#e9edf2` | 574 |
| `#8b98ae` | 580 |
| `#637083` | 582 |
| `#2f4bd0` | 584 |
| `#344fbf` | 598 |
| `#1d2839` | 600 |
| `#3c57d3` | 604 |
| `#eef2ff` | 606 |
| `#43506a` | 612 |
| `#263144` | 626 |
| `#8792a4` | 628 |
| `#657185` | 632 |
| `#6d788a` | 652 |
| `#334052` | 656, 680 |
| `#8a94a4` | 660 |
| `#273246` | 678 |
| `rgba(30, 45, 75, .09)` | 679 |
| `#0c111b` | 767 |
| `#111826` | 768, 782, 796, 807 |
| `#172132` | 769 |
| `#243247` | 772 |
| `#202d57` | 773, 809, 814, 830, 832, 843, 846 |
| `#f5f7fb` | 774, 809 |
| `#3c5ceb` | 777 |
| `#3150d3` | 778 |
| `#a9bcff` | 779, 809, 856 |
| `#293548` | 780 |
| `#5ed3a3` | 783 |
| `#ff7c88` | 784 |
| `rgba(0, 0, 0, .2)` | 799 |
| `#c9d5ee` | 805 |
| `rgba(0, 0, 0, .22)` | 806 |
| `#91a9ff` | 814, 843 |
| `#c5d0e3` | 815 |
| `#63738c` | 815, 842 |
| `#b2c2ff` | 816 |
| `#183b35` | 817 |
| `#472b37` | 818 |
| `#34445e` | 821 |
| `#c0ccdf` | 821 |
| `#c8d4e8` | 824 |
| `#c3d0ff` | 825, 845 |
| `rgba(0, 0, 0, .18)` | 836, 848 |
| `#d4ddff` | 847 |
| `#151f32` | 854 |

## Appendix B — Other Public SVG Assets

These files are present in `public/` but are not referenced by the inspected application. Their intrinsic coordinate systems are useful for inventory only; no current product placement or accessibility labeling is established.

| File | SVG viewBox | Main source fill |
|---|---|---|
| `public/file.svg` | `0 0 16 16` | `#666` |
| `public/globe.svg` | `0 0 16 16` | `#666`, clip path `#fff` |
| `public/next.svg` | `0 0 394 80` | `#000` |
| `public/vercel.svg` | `0 0 1155 1000` | `#fff` |
| `public/window.svg` | `0 0 16 16` | `#666` |
