/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const logo = fs.readFileSync(path.join(__dirname, "../public/assets/themiteus-prep-logo-dark.png")).toString("base64");
const escape = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const copy = {
  en: { kicker: "DİM Year 9 · Revision notes", subtitle: "Revision notes", complete: "Keep learning.", message: "Continue your revision with Themiteus Prep.", motto: "Prepare. Advance. Achieve." },
  ru: { kicker: "DİM · 9 класс · Конспекты", subtitle: "Конспект для подготовки", complete: "Продолжайте учиться.", message: "Продолжайте подготовку с Themiteus Prep.", motto: "Готовьтесь. Развивайтесь. Достигайте." },
  az: { kicker: "DİM · 9-cu sinif · Konspektlər", subtitle: "Hazırlıq konspekti", complete: "Öyrənməyə davam edin.", message: "Hazırlığınıza Themiteus Prep ilə davam edin.", motto: "Hazırlaşın. İnkişaf edin. Nail olun." },
};
const css = `@page dim-closing { size: A4; margin: 0; @top-left { content: none } @bottom-left { content: none } @bottom-right { content: none } }
.dim-cover h1 { font-size: 27pt; line-height: 1.15; overflow-wrap: anywhere; }
.dim-back { page: dim-closing; break-before: page; break-after: auto; }
.dim-back .cover-rule { margin-top: 65mm; }
`;
function covers(language, title, number) {
  const c = copy[language];
  const brand = `<div class="cover-brand"><img src="data:image/png;base64,${logo}" alt="Themiteus Prep"></div>`;
  const bottom = `<div class="cover-bottom"><span>${escape(c.motto)}</span><span>themiteus.study</span></div>`;
  const front = `<section class="cover dim-cover">${brand}<div class="cover-rule"></div><p class="cover-kicker">${escape(c.kicker)}</p><h1>${escape(title)}</h1><p class="cover-subtitle">${escape(c.subtitle)}</p><div class="cover-number">${String(number).padStart(2, "0")}</div>${bottom}</section>`;
  const back = `<section class="cover dim-cover dim-back">${brand}<div class="cover-rule"></div><p class="cover-kicker">Themiteus Prep</p><h1>${escape(c.complete)}</h1><p class="cover-subtitle">${escape(c.message)}</p>${bottom}</section>`;
  return { front, back };
}
module.exports = { covers, css };
