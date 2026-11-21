import type { ReactNode } from "react";

// Render the supplied transcription as text; student examples are never executed.
const circled = /^[①-⑳]\s*/;
const unescapeMarkdown = (s: string) => s.replace(/\\([\\[\]()<>*+=|.-])/g, "$1");
const clean = (s: string) => unescapeMarkdown(s.replace(/\s*\\?\[[А-Яа-яЁё][^\]]*\\?\](?::)?/g, "").replace(/\\?\[[А-Яа-яЁё][^\]]*\\?\]/g, "")).trim();
const isEditorial = (s: string) => /^[А-Яа-яЁё]/.test(s) || /^\\?\[\s*[А-Яа-яЁё]/.test(s);
const isDiagramLine = (s: string) => /[┌┐└┘├┤┬┴┼─│▼▲]/.test(s);
const isCodeLine = (s: string) => /^(?:INPUT|OUTPUT|IF\b|ELSE\b|ELSEIF\b|ENDIF\b|CASE\b|OTHERWISE\b|ENDCASE\b|FOR\b|NEXT\b|WHILE\b|ENDWHILE\b|REPEAT\b|UNTIL\b|DECLARE\b|[A-Za-z][\w]*(?:\[[^\]]+\])?\s*←)/i.test(s);
const isHeading = (s: string) => {
  const t = clean(s);
  return !!t && t.length < 105 && !circled.test(t) && !/^[•.→↓↑↺|]/.test(t) &&
    !isDiagramLine(t) && !isEditorial(t) && !isCodeLine(t) &&
    !/^(?:code|solution|answer|task|ex\.?|example)\s*[:(]/i.test(t) &&
    !/[.!?:;]$/.test(t) && !/[—=←]/.test(t);
};
function Inline({ text }: { text: string }) {
  const parts = clean(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return <>{parts.map((part, i) => part.startsWith("**") && part.endsWith("**")
    ? <strong key={i}>{part.slice(2, -2)}</strong>
    : part.startsWith("*") && part.endsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : part)}</>;
}

function formatCode(lines: string[]) {
  let depth = 0;
  return lines.map((line) => {
    const text = clean(line);
    if (/^(?:ENDIF|ENDCASE|ENDWHILE|NEXT|UNTIL|ELSE|OTHERWISE)\b/i.test(text)) depth = Math.max(0, depth - 1);
    const output = "    ".repeat(depth) + text;
    if (/^(?:IF\b.*\bTHEN|ELSE\b|FOR\b|WHILE\b|REPEAT\b|CASE\b.*\bOF|OTHERWISE\b)/i.test(text)) depth++;
    return output;
  }).join("\n");
}

export function NotesContent({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  for (let i = 0; i < lines.length;) {
    const start = i, raw = lines[i], line = raw.trim();
    if (!line || /^-{3,}$/.test(line) || isEditorial(line) || /^\\?\[Figure\s+\d/i.test(line)) { i++; continue; }
    if (/^\|/.test(line) && i + 1 < lines.length && /^\|\s*:?-{2,}/.test(lines[i + 1].trim())) {
      const rows: string[][] = [];
      while (i < lines.length && /^\|/.test(lines[i].trim())) {
        if (i !== start + 1) rows.push(lines[i].trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(x => clean(x)));
        i++;
      }
      blocks.push(<div className="physics-table-wrap" key={start}><table className="physics-table"><thead><tr>{rows[0].map((cell, n) => <th key={n}><Inline text={cell} /></th>)}</tr></thead><tbody>{rows.slice(1).map((row, n) => <tr key={n}>{row.map((cell, j) => <td key={j}><Inline text={cell} /></td>)}</tr>)}</tbody></table></div>); continue;
    }
    if (/^code\s*:/i.test(line) || isCodeLine(clean(line))) {
      const code: string[] = [];
      const first = line.replace(/^code\s*:\s*/i, "");
      if (isCodeLine(clean(first))) code.push(first);
      i++;
      while (i < lines.length) {
        const t = lines[i].trim();
        if (!t) { i++; continue; }
        if (!isCodeLine(clean(t))) break;
        code.push(t); i++;
      }
      if (code.length) blocks.push(<pre className="cs-code" key={start}><code>{formatCode(code)}</code></pre>);
      else blocks.push(<p key={start}><Inline text={line} /></p>);
      continue;
    }
    if (isDiagramLine(line)) {
      const visual: string[] = [];
      while (i < lines.length) {
        const t = lines[i];
        if (!t.trim()) { if (i + 1 < lines.length && isDiagramLine(lines[i + 1])) { visual.push(""); i++; continue; } break; }
        if (!isDiagramLine(t)) break;
        visual.push(unescapeMarkdown(t)); i++;
      }
      blocks.push(<pre className="cs-diagram" aria-label="Diagram transcribed from the source" key={start}>{visual.join("\n")}</pre>); continue;
    }
    if (isHeading(line)) { blocks.push(<h2 key={i} id={`section-${i}`}><Inline text={line} /></h2>); i++; continue; }
    if (/^[•]/.test(line)) {
      const entries: string[] = [];
      while (i < lines.length) {
        if (!lines[i].trim()) { if (lines[i + 1]?.trim().startsWith("•")) { i++; continue; } break; }
        if (!lines[i].trim().startsWith("•")) break;
        entries.push(lines[i].trim().replace(/^•\s*/, "")); i++;
      }
      blocks.push(<ul key={start}>{entries.map((x, n) => <li key={n}><Inline text={x} /></li>)}</ul>); continue;
    }
    const text = line.replace(circled, "").replace(/^\.\s+/, "");
    const definition = text.match(/^([^—]{1,75})\s+—\s+(.+)$/);
    blocks.push(<p key={i}>{definition ? <><strong><Inline text={definition[1]} /></strong> — <Inline text={definition[2]} /></> : <Inline text={text} />}</p>); i++;
  }
  const headings = lines.map((line, i) => ({ line, i })).filter(({ line }) => isHeading(line.trim()) && /(?:chapter|ch\.\s*\d)/i.test(line)).slice(0, 20);
  return <div className="economics-content">{headings.length > 1 && <nav className="cs-contents" aria-label="Chapter contents"><strong>In this chapter</strong><ul>{headings.map(({line, i}) => <li key={i}><a href={`#section-${i}`}>{clean(line)}</a></li>)}</ul></nav>}{blocks}</div>;
}

