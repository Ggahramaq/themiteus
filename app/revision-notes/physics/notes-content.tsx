import type { ReactNode } from "react";

// The supplied transcription contains a mixture of single and doubled
// backslashes. Normalise them for display while keeping notes.json unchanged.
const symbols: Record<string, string> = {
  times: "×", cdot: "·", div: "÷", Delta: "Δ", rho: "ρ", theta: "θ",
  lambda: "λ", Omega: "Ω", circ: "°", ne: "≠", propto: "∝",
  rightarrow: "→", uparrow: "↑", downarrow: "↓", oplus: "⊕",
  mid: "|", quad: "  ", sin: "sin",
};

function math(expression: string): ReactNode {
  const s = expression.replace(/\\\\/g, "\\").replace(/\\begin\{(?:aligned|cases)\}|\\end\{(?:aligned|cases)\}/g, " ").replace(/&/g, " ");
  let pos = 0, key = 0;
  function group(): ReactNode {
    const out: ReactNode[] = [];
    while (pos < s.length && s[pos] !== "}") {
      const c = s[pos++];
      if (c === "{") { out.push(<span key={key++}>{group()}</span>); continue; }
      if (c === "^" || c === "_") {
        let value: ReactNode;
        if (s[pos] === "{") { pos++; value = group(); }
        else value = s[pos++] || "";
        out.push(c === "^" ? <sup key={key++}>{value}</sup> : <sub key={key++}>{value}</sub>);
        continue;
      }
      if (c !== "\\") { out.push(c); continue; }
      const name = s.slice(pos).match(/^[a-zA-Z]+/)?.[0];
      if (!name) { out.push(s[pos++] || ""); continue; }
      pos += name.length;
      if (name === "frac") {
        const next = () => { if (s[pos] === "{") { pos++; return group(); } return s[pos++] || ""; };
        const numerator = next(), denominator = next();
        out.push(<span className="economics-fraction" key={key++}><span>{numerator}</span><span>{denominator}</span></span>);
      } else if (name === "text") {
        if (s[pos] === "{") { pos++; out.push(<span key={key++}>{group()}</span>); }
      } else if (name === "xrightarrow") {
        if (s[pos] === "[") { const end = s.indexOf("]", pos); pos = end < 0 ? pos : end + 1; }
        if (s[pos] === "{") { pos++; group(); }
        out.push("→");
      } else out.push(symbols[name] ?? name);
    }
    if (s[pos] === "}") pos++;
    return out;
  }
  return <span className="physics-formula">{group()}</span>;
}

function Inline({ text }: { text: string }) {
  // Source annotations are retained in the JSON for editorial review.
  const cleaned = text.replace(/\s*\*\(Прим\.:.*?\)\*/g, "").replace(/\s*\(Прим\.:.*?\)/g, "")
    .replace(/\\([)=+!*[\]])/g, "$1").replace(/\\\\\(/g, "\\(").replace(/\\\\\)/g, "\\)");
  const parts = cleaned.split(/(\*\*[^*]+\*\*|\$[^$\n]+\$|\\\([^]*?\\\)|\*[^*]+\*)/g);
  return <>{parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}><Inline text={part.slice(2, -2)} /></strong>;
    if (part.startsWith("$") && part.endsWith("$")) return <span key={i}>{math(part.slice(1, -1))}</span>;
    if (part.startsWith("\\(") && part.endsWith("\\)")) return <span key={i}>{math(part.slice(2, -2))}</span>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={i}><Inline text={part.slice(1, -1)} /></em>;
    return part;
  })}</>;
}

function ReflectionDiagram() {
  return <figure className="economics-figure"><svg viewBox="0 0 440 255" role="img" aria-label="Reflection from a plane mirror: the angle of incidence equals the angle of reflection, measured from the normal">
    <path d="M35 195H405 M220 195V22" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="7 5" />
    <path d="M65 195H375 M90 55L220 195L350 55" fill="none" stroke="var(--brand)" strokeWidth="3" />
    <text x="100" y="50">Incident ray</text><text x="292" y="50">Reflected ray</text><text x="228" y="32">Normal</text><text x="165" y="158">i</text><text x="262" y="158">r</text><text x="180" y="225">Plane mirror</text>
  </svg><figcaption>Reflection at a plane mirror: angles are measured from the normal.</figcaption></figure>;
}

function RefractionDiagram() {
  return <figure className="economics-figure"><svg viewBox="0 0 440 255" role="img" aria-label="A light ray passes from air into glass and bends towards the normal">
    <path d="M30 125H410" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M220 20V235" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="7 5" />
    <path d="M95 30L220 125L275 225" fill="none" stroke="var(--brand)" strokeWidth="3" />
    <text x="35" y="105">Air</text><text x="35" y="150">Glass</text><text x="228" y="30">Normal</text><text x="70" y="25">Incident ray</text><text x="280" y="220">Refracted ray</text><text x="194" y="101">i</text><text x="235" y="155">r</text>
  </svg><figcaption>Light entering glass from air bends towards the normal. The angles are measured from the normal.</figcaption></figure>;
}

function LensDiagram() {
  return <figure className="economics-figure"><svg viewBox="0 0 440 255" role="img" aria-label="Parallel rays entering a converging lens meet at the principal focus">
    <path d="M25 128H415" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" />
    <path d="M205 28 Q235 128 205 228 Q175 128 205 28Z" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M30 65H205L340 128 M30 191H205L340 128" fill="none" stroke="var(--brand)" strokeWidth="3" />
    <circle cx="340" cy="128" r="4" /><text x="329" y="151">F</text><text x="40" y="50">Parallel rays</text><text x="145" y="245">Converging lens</text><text x="300" y="175">Principal focus</text>
  </svg><figcaption>Rays parallel to the principal axis converge at the principal focus.</figcaption></figure>;
}

function FibreDiagram() {
  return <figure className="economics-figure"><svg viewBox="0 0 440 190" role="img" aria-label="Light zigzags along an optical fibre through total internal reflection">
    <path d="M20 35H420 M20 155H420" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M25 85L95 155L215 35L335 155L415 75" fill="none" stroke="var(--brand)" strokeWidth="3" />
    <text x="35" y="25">Optical fibre</text><text x="135" y="180">Total internal reflection</text>
  </svg><figcaption>Light remains inside an optical fibre through repeated total internal reflection.</figcaption></figure>;
}

function corrected(text: string) {
  return text
    .replace("look straight at the bottom of the meniscus", "read a concave meniscus at its bottom, at eye level")
    .replace("The acceleration is also given by the gradient of the graph", "The gradient of a velocity–time graph gives acceleration.")
    .replace("The distance travelled by an object can be found by determining the area beneath the graph.", "The signed area beneath a velocity–time graph gives displacement. Total distance is the sum of the unsigned areas.")
    .replace("$Distance=area$", "$Displacement=signed\\ area$")
    .replace("Rise over run, or change in X divide by change in Y axis.", "Rise over run, or change in Y divided by change in X.")
    .replace("is the temperature at which particles have no kinetic energy", "is the lowest possible temperature, at which a system has minimum thermal energy")
    .replace("The light rays are the fastest in vacuum and the slowest in solids.", "Light travels fastest in a vacuum. Its speed in a material depends on that material’s refractive index.")
    .replace("$Vacuum\\rightarrow Gas\\rightarrow Liquid\\rightarrow solid$", "")
    .replace("is partially reflected back into the more dense medium, because the angle of incidence is greater than the critical angle", "is completely reflected back into the optically denser medium when the angle of incidence is greater than the critical angle");
}

export function NotesContent({ content }: { content: string }) {
  const lines = corrected(content)
    .replace(/Участок ([A-E]):/g, "Section $1:")
    .replace(/От Solid к Liquid:/g, "Solid to liquid:")
    .replace(/От Liquid к Gas:/g, "Liquid to gas:")
    .replace(/От Gas к Liquid:/g, "Gas to liquid:")
    .replace(/От Liquid к Solid:/g, "Liquid to solid:")
    .replace(/Обозначены:/g, "Labels:")
    .split("\n"), blocks: ReactNode[] = [];
  for (let i = 0; i < lines.length;) {
    const line = lines[i].trim(), start = i;
    const image = line.match(/^!\[([^\]]+)\]\(\/physics-diagrams\/([a-z-]+\.png)\)$/);
    if (image) { blocks.push(<figure className="physics-supplied-diagram" key={i}><a href={`/physics-diagrams/${image[2]}`} target="_blank" rel="noreferrer" aria-label={`Open full-size diagram: ${image[1]}`}><img src={`/physics-diagrams/${image[2]}`} alt={image[1]} suppressHydrationWarning /></a><figcaption>{image[1]}</figcaption></figure>); i++; continue; }
    if (!line || /^-{3,}$/.test(line)) { i++; continue; }
    if (/^\|/.test(line) && i + 1 < lines.length && /^\|\s*:?-{2,}/.test(lines[i + 1].trim())) {
      const rows: string[][] = [];
      while (i < lines.length && /^\|/.test(lines[i].trim())) {
        if (i !== start + 1) rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map(x => x.trim()));
        i++;
      }
      blocks.push(<div className="physics-table-wrap" key={start}><table className="physics-table"><thead><tr>{rows[0].map((cell, n) => <th key={n}><Inline text={cell} /></th>)}</tr></thead><tbody>{rows.slice(1).map((row, n) => <tr key={n}>{row.map((cell, j) => <td key={j}>{/[А-Яа-яЁё]/.test(cell) ? "Diagram reference — source image needed." : <Inline text={cell} />}</td>)}</tr>)}</tbody></table></div>); continue;
    }
    if (/[А-Яа-яЁё]/.test(line) && !/Прим\.:/.test(line)) {
      if (/полноценный чертеж.*отражения|полноценный чертеж: зеркало/i.test(line)) blocks.push(<ReflectionDiagram key={i} />);
      else if (/перехода луча из воздуха .* в стекло/i.test(line)) blocks.push(<RefractionDiagram key={i} />);
      else if (/собирающей линзы с ходом параллельных лучей/i.test(line)) blocks.push(<LensDiagram key={i} />);
      else if (/оптического волокна, внутри которого луч/i.test(line)) blocks.push(<FibreDiagram key={i} />);
      else {
        const remainder = line.replace(/\\\[[^\]]*\\\]/g, "").trim();
        blocks.push(<p className="physics-visual-note" key={i}>Diagram reference: the original illustration is needed for this item.{remainder && !/[А-Яа-яЁё]/.test(remainder) && <> <Inline text={remainder} /></>}</p>);
      }
      i++; continue;
    }
    const heading = line.match(/^#{1,4}\s+(.+)$/);
    if (heading) { blocks.push(<h2 key={i}><Inline text={heading[1]} /></h2>); i++; continue; }
    if (/^\*\*[^*]+\*\*$/.test(line)) { blocks.push(<h2 key={i}><Inline text={line.slice(2, -2)} /></h2>); i++; continue; }
    const item = line.match(/^[-*]\s+(.+)$/);
    if (item) {
      const entries: ReactNode[] = [];
      while (i < lines.length) {
        const found = lines[i].trim().match(/^[-*]\s+(.+)$/); if (!found) break;
        const itemText = found[1].replace(/\\\[[^\]]*[А-Яа-яЁё][^\]]*\\\]/g, "[Diagram reference: source image needed]");
        entries.push(<li key={i}><Inline text={itemText} /></li>); i++;
      }
      blocks.push(<ul key={start}>{entries}</ul>); continue;
    }
    blocks.push(<p key={i}><Inline text={line} /></p>); i++;
  }
  return <div className="economics-content">{blocks}</div>;
}
