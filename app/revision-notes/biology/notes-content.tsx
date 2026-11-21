import type { ReactNode } from "react";

const symbols: Record<string, string> = { rightarrow: "→", leftrightarrow: "↔", uparrow: "↑", downarrow: "↓", times: "×", circ: "°", mu: "μ", pm: "±" };
function math(expression: string): ReactNode {
  const source = expression.replace(/\\\\/g, "\\"); let pos = 0, key = 0;
  function group(): ReactNode {
    const out: ReactNode[] = [];
    while (pos < source.length && source[pos] !== "}") {
      const c = source[pos++];
      if (c === "{") { out.push(<span key={key++}>{group()}</span>); continue; }
      if (c === "_" || c === "^") {
        let value: ReactNode;
        if (source[pos] === "{") { pos++; value = group(); } else value = source[pos++] || "";
        out.push(c === "_" ? <sub key={key++}>{value}</sub> : <sup key={key++}>{value}</sup>); continue;
      }
      if (c !== "\\") { out.push(c); continue; }
      const name = source.slice(pos).match(/^[a-zA-Z]+/)?.[0];
      if (!name) { out.push(source[pos++] || ""); continue; }
      pos += name.length;
      if (name === "frac") {
        const next = () => { if (source[pos] === "{") { pos++; return group(); } return source[pos++] || ""; };
        const numerator = next(), denominator = next();
        out.push(<span className="economics-fraction" key={key++}><span>{numerator}</span><span>{denominator}</span></span>);
      } else if (name === "text" && source[pos] === "{") { pos++; out.push(<span key={key++}>{group()}</span>); }
      else if (name === "xrightarrow") { if (source[pos] === "{") { pos++; group(); } out.push("→"); }
      else out.push(symbols[name] ?? name);
    }
    if (source[pos] === "}") pos++;
    return out;
  }
  return <span>{group()}</span>;
}
function Inline({ text }: { text: string }) {
  const clean = text.replace(/\\\\\(/g, "\\(").replace(/\\\\\)/g, "\\)");
  return <>{clean.split(/(\*\*[^*]+\*\*|\$[^$\n]+\$|\\\([^]*?\\\)|\*[^*]+\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}><Inline text={part.slice(2, -2)} /></strong> :
    part.startsWith("$") && part.endsWith("$") ? <span key={i}>{math(part.slice(1, -1))}</span> :
    part.startsWith("\\(") && part.endsWith("\\)") ? <span key={i}>{math(part.slice(2, -2))}</span> :
    part.startsWith("*") && part.endsWith("*") ? <em key={i}><Inline text={part.slice(1, -1)} /></em> : part.replace(/\\([.()+|])/g, "$1"))}</>;
}

type ListItem = { text: string; children: ListBlock[] };
type ListBlock = { ordered: boolean; items: ListItem[] };
const listLine = /^(\s*)(?:([*+-])\s+|(\d+)\.\s+)(.*)$/;

function readList(lines: string[], from: number, indent: number): [ListBlock, number] {
  const first = lines[from].match(listLine)!;
  const block: ListBlock = { ordered: Boolean(first[3]), items: [] };
  let i = from;
  while (i < lines.length) {
    const match = lines[i].match(listLine);
    if (!match || match[1].length < indent) break;
    if (match[1].length > indent) {
      if (!block.items.length) break;
      const [child, next] = readList(lines, i, match[1].length);
      block.items[block.items.length - 1].children.push(child); i = next; continue;
    }
    if (Boolean(match[3]) !== block.ordered) break;
    block.items.push({ text: match[4].trim(), children: [] }); i++;
  }
  return [block, i];
}
function List({ block }: { block: ListBlock }) {
  const children = block.items.map((item, i) => <li key={i}><Inline text={item.text} />{item.children.map((child, j) => <List key={j} block={child} />)}</li>);
  return block.ordered ? <ol>{children}</ol> : <ul>{children}</ul>;
}
function BinomialFigure() {
  return <figure className="economics-figure"><svg viewBox="0 0 520 140" role="img" aria-label="The scientific name Panthera tigris has the genus Panthera and the specific name tigris">
    <text x="120" y="50" fontSize="28" fontStyle="italic">Panthera</text><text x="270" y="50" fontSize="28" fontStyle="italic">tigris</text>
    <path d="M170 58v20 M310 58v20" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <text x="145" y="110" fontSize="16">Genus</text><text x="265" y="110" fontSize="16">Specific name</text>
  </svg><figcaption>A binomial name consists of the genus and the specific name.</figcaption></figure>;
}
function OsmosisFigure() {
  return <figure className="economics-figure"><svg viewBox="0 0 560 185" role="img" aria-label="Osmosis: net movement of water from a dilute solution across a partially permeable membrane to a more concentrated solution">
    <rect x="20" y="18" width="520" height="105" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M280 18v105" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="5 5" />
    <path d="M175 72h205m-12-8 12 8-12 8" fill="none" stroke="var(--brand)" strokeWidth="3" />
    <text x="42" y="52" fontSize="15">Dilute solution</text><text x="42" y="103" fontSize="13">Higher water potential</text>
    <text x="345" y="52" fontSize="15">Concentrated solution</text><text x="345" y="103" fontSize="13">Lower water potential</text>
    <text x="199" y="160" fontSize="14">Partially permeable membrane</text>
  </svg><figcaption>Net water movement is from higher to lower water potential through a partially permeable membrane.</figcaption></figure>;
}
export function NotesContent({ content }: { content: string }) {
  const lines = content.split("\n"), blocks: ReactNode[] = [];
  for (let i = 0; i < lines.length;) {
    const line = lines[i].trim();
    if (!line || /^-{3,}$/.test(line)) { i++; continue; }
    if (/^\|/.test(line) && /^\|\s*:?-{2,}/.test(lines[i + 1]?.trim() || "")) {
      const rows: string[][] = []; const start = i;
      while (i < lines.length && /^\|/.test(lines[i].trim())) {
        if (i !== start + 1) rows.push(lines[i].trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(cell => cell.trim()));
        i++;
      }
      blocks.push(<div className="physics-table-wrap" key={start}><table className="physics-table"><thead><tr>{rows[0].map((cell, n) => <th scope="col" key={n}><Inline text={cell} /></th>)}</tr></thead><tbody>{rows.slice(1).map((row, n) => <tr key={n}>{row.map((cell, j) => <td key={j}><Inline text={cell} /></td>)}</tr>)}</tbody></table></div>); continue;
    }
    const heading = line.match(/^\*\*([^*]+)\*\*$/);
    if (heading) { blocks.push(<h2 key={i}>{heading[1]}</h2>); if (heading[1] === "1.2") blocks.push(<BinomialFigure key={`figure-${i}`} />); if (heading[1] === "3.2") blocks.push(<OsmosisFigure key={`osmosis-${i}`} />); i++; continue; }
    const list = lines[i].match(listLine);
    if (list) { const [block, next] = readList(lines, i, list[1].length); blocks.push(<List key={i} block={block} />); i = next; continue; }
    blocks.push(<p key={i}><Inline text={line} /></p>); i++;
  }
  return <div className="economics-content">{blocks}</div>;
}
