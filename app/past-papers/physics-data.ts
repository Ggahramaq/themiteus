export type PhysicsPaper = { year: number; session: string; paper: number; variant: number | null; paperCode: string; title: string; pdfUrl: string; audioUrl?: string | null; insertUrl?: string | null; transcriptUrl?: string | null; markSchemeUrl?: string };
export type PhysicsFilters = { year: string; session: string; paper: string; variant: string };

export const sessionOrder: Record<string, number> = { "Oct/Nov": 0, "May/June": 1, March: 2, "Feb/March": 2 };

export function filterPhysicsPapers(papers: PhysicsPaper[], filters: PhysicsFilters) {
  return papers.filter(p => (!filters.year || String(p.year) === filters.year) && (!filters.session || p.session === filters.session) && (!filters.paper || String(p.paper) === filters.paper) && (!filters.variant || String(p.variant) === filters.variant)).slice().sort((a, b) => b.year - a.year || (sessionOrder[a.session] ?? 99) - (sessionOrder[b.session] ?? 99) || a.session.localeCompare(b.session) || a.paper - b.paper || (a.variant ?? 0) - (b.variant ?? 0) || a.paperCode.localeCompare(b.paperCode, undefined, { numeric: true }));
}

type PaperIdentity = { year: number; session: string; paperCode: string | null };
type MarkScheme = PaperIdentity & { syllabusCode: string; markSchemeUrl: string; appliesToPaperCodes?: string[] };

function sessionKey(session: string) {
  const value = session.toLowerCase().replace(/[^a-z]/g, "");
  if (["march", "febmarch", "februarymarch"].includes(value)) return "march";
  if (["mayjune", "mayjun", "june", "jun"].includes(value)) return "june";
  if (["octnov", "octobernovember", "november", "nov"].includes(value)) return "november";
  return value;
}

function paperKey(code: string, paper: PaperIdentity, paperCode = paper.paperCode) {
  return JSON.stringify([code, paper.year, sessionKey(paper.session), paperCode]);
}

export function matchMarkSchemes<T extends PhysicsPaper>(code: string, papers: T[], schemes: MarkScheme[], exclusions: PaperIdentity[] = [], options: { requireMatches?: boolean } = {}): (T & { markSchemeUrl?: string })[] {
  const excluded = new Set(exclusions.map(paper => paperKey(code, paper)));
  const matches = new Map<string, string>();
  for (const scheme of schemes) {
    if (scheme.syllabusCode !== code) continue;
    const codes = scheme.appliesToPaperCodes ?? (scheme.paperCode === null ? [] : [scheme.paperCode]);
    for (const paperCode of codes) {
      const key = paperKey(code, scheme, paperCode);
      const previous = matches.get(key);
      if (previous && previous !== scheme.markSchemeUrl) throw new Error(`Ambiguous mark scheme: ${key}`);
      matches.set(key, scheme.markSchemeUrl);
    }
  }
  return papers.filter(paper => !excluded.has(paperKey(code, paper))).map(paper => {
    const markSchemeUrl = matches.get(paperKey(code, paper));
    if (options.requireMatches && !markSchemeUrl) throw new Error(`Missing mark scheme: ${paperKey(code, paper)}`);
    return { ...paper, markSchemeUrl };
  });
}
