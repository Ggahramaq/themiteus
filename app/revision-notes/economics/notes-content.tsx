import type { ReactNode } from "react";

// The source includes some formulae flattened during transcription. These are
// expanded only where the intended notation is clear from the surrounding text.
const formulaCorrections: Record<string, string> = {
  "PriceelasticityofDemand=PercentagechangeinquantitydemandedPercentagechangeinprice": "Price elasticity of demand = \\(\\frac{percentage change in quantity demanded}{percentage change in price}\\)",
  "PED=PercentagechangeinquantitydemandedPercentagechangeinprice": "PED = \\(\\frac{percentage change in quantity demanded}{percentage change in price}\\)",
  "PercentagechangeinQD=ChangeindemandOld/Originaldemand100": "Percentage change in quantity demanded = (change in demand / original demand) × 100",
  "Percentagechangeinprice=ChangeinpriceOrig/Oldprice100": "Percentage change in price = (change in price / original price) × 100",
  "PES=PercentagechangeinQSPercentagechangeinprice": "PES = \\(\\frac{percentage change in quantity supplied}{percentage change in price}\\)",
  "Percentchange=Newvalue-OldvalueOldvalue": "Percentage change = (new value - old value) / old value",
  "AveragePropensitytoconsume=consumptiontotald.income or APC=CY": "Average propensity to consume = consumption / total disposable income, or APC = C / Y",
  "AveragePropensitytoSave=SavingIncome or APS=SY": "Average propensity to save = saving / income, or APS = S / Y",
  "Average Total Cost = TotalCostTotaloutput": "Average total cost = total cost / total output",
  "Fixed cost = Totalcost-Variablecost": "Fixed cost = total cost - variable cost",
  "Variable cost = Totalcost-Totalfixedcost": "Variable cost = total cost - total fixed cost",
  "Average fixed cost = TotalfixedcostTotaloutput": "Average fixed cost = total fixed cost / total output",
  "Average Variable cost = TotalvariablecostTotaloutput": "Average variable cost = total variable cost / total output",
  "Total revenue = PriceQuantitysold": "Total revenue = price × quantity sold",
  "Average revenue = TotalrevenueQuantitysold": "Average revenue = total revenue / quantity sold",
  "Price = TotalrevenueQuantitysold": "Price = total revenue / quantity sold",
  "Total profit = Totalrevenue-Totalcost": "Total profit = total revenue - total cost",
  "Average product of labour = total outputnumber of workers": "Average product of labour = total output / number of workers",
  "Unemployment rate = NumberofUnemployedLabourForce100": "Unemployment rate = (number of unemployed / labour force) × 100",
  "RealGDP=NominalGDP(PreviousPriceIndexCurrentPriceIndex)": "Real GDP = nominal GDP × (previous price index / current price index)",
  "RealGDPpercapita=RealGDPTotal population": "Real GDP per capita = real GDP / total population",
  "UR=NoULF": "Unemployment rate = number of unemployed / labour force",
};

function correctFormula(text: string) {
  let result = text;
  for (const [from, to] of Object.entries(formulaCorrections)) result = result.replace(from, to);
  return result.replace("Percentage change in Quantity demandedPercentage change in price", "percentage change in quantity demanded / percentage change in price");
}

function mathText(value: string) {
  return value.replace(/\\text\{([^{}]*)\}/g, "$1").replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1 / $2)").replace(/\\Delta/g, "Δ").replace(/\\times/g, "×").replace(/\\checkmark/g, "✓").replace(/\\%/g, "%");
}

function MathInline({ expression }: { expression: string }) {
  const simplified = expression.replace(/\\text\{([^{}]*)\}/g, "$1");
  const parts = simplified.split(/(\\frac\{[^{}]*\}\{[^{}]*\})/g);
  return <span className="economics-math">{parts.map((part, index) => {
    const fraction = part.match(/^\\frac\{([^{}]*)\}\{([^{}]*)\}$/);
    return fraction ? <span className="economics-fraction" key={index} aria-label={`${mathText(fraction[1])} divided by ${mathText(fraction[2])}`}><span aria-hidden="true">{mathText(fraction[1])}</span><span aria-hidden="true">{mathText(fraction[2])}</span></span> : mathText(part);
  })}</span>;
}

function Inline({ text }: { text: string }) {
  const parts = correctFormula(text).split(/(\*\*[^*]+\*\*|\\\([^]*?\\\)|\*[^*]+\*)/g);
  return <>{parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("\\(") && part.endsWith("\\)")) return <MathInline expression={part.slice(2, -2)} key={i} />;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  })}</>;
}

function Definition({ text }: { text: string }) {
  const match = text.match(/^([①-⑳㉑-㊿]?\s*(?:!\s*)?[^–]{2,100})\s–\s(.*)$/);
  return match ? <><strong>{match[1].trim()}</strong> - <Inline text={match[2]} /></> : <Inline text={text} />;
}

function Diagram({ description }: { description: string }) {
  const ppc = /оси Good A и Good B/.test(description);
  const demand = /кривая спроса D, оси/.test(description);
  if (!ppc && !demand) return <p className="economics-diagram-reference"><strong>Diagram reference for review:</strong> <Inline text={description} /></p>;
  const label = ppc ? "Production possibility curve with X inside, Y on, and Z outside the frontier" : "Downward-sloping demand curve, with price and quantity demanded on the axes";
  return <figure className="economics-figure"><svg viewBox="0 0 440 255" role="img" aria-label={label}>
    <path d="M70 20V205H410" fill="none" stroke="currentColor" strokeWidth="2" />
    {ppc ? <><path d="M85 38 Q320 60 380 195" fill="none" stroke="var(--brand)" strokeWidth="3" /><circle cx="160" cy="150" r="4" fill="currentColor" /><text x="170" y="150">X</text><circle cx="264" cy="85" r="4" fill="currentColor" /><text x="274" y="80">Y</text><circle cx="350" cy="58" r="4" fill="currentColor" /><text x="360" y="58">Z</text><text x="205" y="240">Good A</text><text transform="translate(20 145) rotate(-90)">Good B</text></> : <><path d="M100 40 L365 185" fill="none" stroke="var(--brand)" strokeWidth="3" /><text x="370" y="185">D</text><text x="170" y="240">Quantity demanded</text><text transform="translate(20 140) rotate(-90)">Price</text></>}
  </svg><figcaption>{label}. Schematic, not to scale.</figcaption></figure>;
}

export function NotesContent({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  for (let i = 0; i < lines.length;) {
    const raw = lines[i], line = raw.trim();
    if (!line || /^---+$/.test(line) || /^>\s*(?:Image\s+\d+|\[(?:Left|Right) Page\])/.test(line) || /^Правая страница:?$/i.test(line)) { i++; continue; }
    const image = line.match(/^!\[([^\]]+)\]\(\/economics-diagrams\/([a-z-]+\.png)\)$/);
    if (image) { blocks.push(<figure className="economics-supplied-diagram" key={i}><a href={`/economics-diagrams/${image[2]}`} target="_blank" rel="noreferrer" aria-label={`Open full-size diagram: ${image[1]}`}><img src={`/economics-diagrams/${image[2]}`} alt={image[1]} suppressHydrationWarning /></a><figcaption>{image[1]}</figcaption></figure>); i++; continue; }
    const heading = line.match(/^(#{2,4})\s+(.+)$/);
    if (heading) {
      const title = <Inline text={heading[2]} />;
      blocks.push(heading[1].length <= 3 ? <h2 key={i}>{title}</h2> : <h3 key={i}>{title}</h3>); i++; continue;
    }
    const visual = line.match(/^>\s*\*\*Diagram \/ visual reference:\*\*\s*(.*)$/);
    if (visual) { blocks.push(<Diagram key={i} description={visual[1]} />); i++; continue; }
    const keyPoint = line.match(/^>\s*\*\*Key point:\*\*\s*(.*)$/);
    if (keyPoint) { blocks.push(<div className="economics-key-point" key={i}><span>Key point</span><p><Definition text={keyPoint[1]} /></p></div>); i++; continue; }
    if (/^>/.test(line)) { blocks.push(<blockquote key={i}><Inline text={line.replace(/^>\s*/, "")} /></blockquote>); i++; continue; }
    const item = line.match(/^[-*]\s+(.+)$/);
    const numbered = line.match(/^\d+[.)]\s+(.+)$/);
    if (item || numbered) {
      const list: ReactNode[] = []; const ordered = !!numbered; const start = i;
      while (i < lines.length) { const found = lines[i].trim().match(ordered ? /^\d+[.)]\s+(.+)$/ : /^[-*]\s+(.+)$/); if (!found) break; list.push(<li key={i}><Definition text={found[1]} /></li>); i++; }
      blocks.push(ordered ? <ol key={start}>{list}</ol> : <ul key={start}>{list}</ul>); continue;
    }
    // Many transcribed lists lack Markdown markers. Keep their source line
    // breaks intact instead of joining unrelated items into a paragraph.
    const group: string[] = []; const start = i;
    while (i < lines.length && lines[i].trim() && !/^(?:#{2,4}\s|>|[-*]\s|\d+[.)]\s|---+$|Правая страница:)/.test(lines[i].trim())) { group.push(lines[i].trim()); i++; }
    if (group.length) blocks.push(<p className="economics-lines" key={start}>{group.map((text, n) => <span key={n}><Definition text={text} /></span>)}</p>);
    else i++;
  }
  return <div className="economics-content">{blocks}</div>;
}
