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
  return <>{clean.split(/(\[[^\]]+\]\((?:https:\/\/[^)]+|\/biology-source-and-coverage-log\.md)\)|\*\*[^*]+\*\*|\$[^$\n]+\$|\\\([^]*?\\\)|\*[^*]+\*)/g).map((part, i) =>
    /^\[/.test(part) && /\]\(/.test(part) ? <a key={i} href={part.slice(part.indexOf("](") + 2, -1)}>{part.slice(1, part.indexOf("]("))}</a> :
    part.startsWith("**") && part.endsWith("**") ? <strong key={i}><Inline text={part.slice(2, -2)} /></strong> :
    part.startsWith("$") && part.endsWith("$") ? <span key={i}>{math(part.slice(1, -1))}</span> :
    part.startsWith("\\(") && part.endsWith("\\)") ? <span key={i}>{math(part.slice(2, -2))}</span> :
    part.startsWith("*") && part.endsWith("*") ? <em key={i}><Inline text={part.slice(1, -1)} /></em> : part.replace(/\\([.()+|])/g, "$1"))}</>;
}

type ListItem = { text: string; children: ListBlock[] };
type ListBlock = { ordered: boolean; start?: number; items: ListItem[] };
const listLine = /^(\s*)(?:([*+-])\s+|(\d+)\.\s+)(.*)$/;

function readList(lines: string[], from: number, indent: number): [ListBlock, number] {
  const first = lines[from].match(listLine)!;
  const block: ListBlock = { ordered: Boolean(first[3]), start: first[3] ? Number(first[3]) : undefined, items: [] };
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
  return block.ordered ? <ol start={block.start}>{children}</ol> : <ul>{children}</ul>;
}
export function NotesContent({ content }: { content: string }) {
  const lines = content.split("\n"), blocks: ReactNode[] = [];
  for (let i = 0; i < lines.length;) {
    const line = lines[i].trim();
    if (!line || /^-{3,}$/.test(line)) { i++; continue; }
    const image = line.match(/^!\[([^\]]+)\]\(econ_diagrams\/([a-z0-9_-]+\.png)\)$/);
    // Some browser extensions add attributes to images before React hydrates.
    if (image) { const caption = lines[i + 1]?.trim().match(/^\*(.+)\*$/); blocks.push(<figure className="economics-supplied-diagram" key={i}><img src={`/igcse-econ-azeri-diagrams/${image[2]}`} alt={image[1]} suppressHydrationWarning /><figcaption>{caption ? caption[1] : image[1]}</figcaption></figure>); i += caption ? 2 : 1; continue; }
    if (/^\|/.test(line) && /^\|\s*:?-{2,}/.test(lines[i + 1]?.trim() || "")) {
      const rows: string[][] = []; const start = i;
      while (i < lines.length && /^\|/.test(lines[i].trim())) {
        if (i !== start + 1) rows.push(lines[i].trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(cell => cell.trim()));
        i++;
      }
      blocks.push(<div className="physics-table-wrap" key={start}><table className="physics-table"><thead><tr>{rows[0].map((cell, n) => <th scope="col" key={n}><Inline text={cell} /></th>)}</tr></thead><tbody>{rows.slice(1).map((row, n) => <tr key={n}>{row.map((cell, j) => <td key={j}><Inline text={cell} /></td>)}</tr>)}</tbody></table></div>); continue;
    }
    const heading = line.match(/^(#{2,3})\s+(.+)$/);
    if (heading) { const section = heading[2].match(/^(?:Subtopic|Подтема|Alt mövzu)\s+([0-9.]+)/); const id = section ? `subtopic-${section[1].replace(/\./g, "-")}` : undefined; blocks.push(heading[1].length === 2 ? <h2 id={id} key={i}>{heading[2]}</h2> : <h3 key={i}>{heading[2]}</h3>); i++; continue; }
    if (line.startsWith("> ")) { const start = i, quote: string[] = []; while (i < lines.length && lines[i].trim().startsWith("> ")) quote.push(lines[i++].trim().slice(2).trim()); blocks.push(<blockquote className="economics-new-formula" key={start}>{quote.map((text, n) => <p key={n}><Inline text={text} /></p>)}</blockquote>); continue; }
    const list = lines[i].match(listLine);
    if (list) { const [block, next] = readList(lines, i, list[1].length); blocks.push(<List key={i} block={block} />); i = next; continue; }
    blocks.push(<p key={i}><Inline text={line} /></p>); i++;
  }
  return <div className="economics-content">{blocks}</div>;
}
