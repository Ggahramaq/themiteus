/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
let s = fs.readFileSync("scripts/generate-dim-russian-pdfs.cjs", "utf8");
for (const [a, b] of [
    ["app/revision-notes/dim/math/notes-content.ru.tsx", "app/revision-notes/dim/math/notes-content.az-full.tsx"],
    ["dim-math-new-diagrams", "dim-math-azeri-diagrams"], ["dim-azerbaijan-russian-diagrams", "dim-azerbaijan-azeri-diagrams"],
    ["dim-mathematics-pdfs/ru", "dim-mathematics-pdfs/az-full"], ["dim-azerbaijani-pdfs/ru", "dim-azerbaijani-pdfs/az-full"],
    ["dim-math-ru.pdf", "dim-math-az.pdf"], ["dim-azerbaijan-language-ru.pdf", "dim-azerbaijan-language-az.pdf"],
    ["notes.ru.json", "notes.full-az.json"], ['lang="ru"', 'lang="az"'], ["Математика", "Riyaziyyat"], ["Азербайджанский язык", "Azərbaycan dili"],
    [" - полный конспект", " - tam konspekt"], ["Содержание", "Mündəricat"], ["Тема", "Mövzu"], ["Конспект для повторения", "Təkrar konspekti"], ["Russian DİM", "Azerbaijani DİM"]
]) s = s.replaceAll(a, b);
fs.writeFileSync("scripts/generate-dim-az-full-pdfs.cjs", s);
