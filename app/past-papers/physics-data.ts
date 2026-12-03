export type PhysicsPaper = { year: number; session: string; paper: number; variant: number | null; paperCode: string; title: string; pdfUrl: string; audioUrl?: string | null };
export type PhysicsFilters = { year: string; session: string; paper: string; variant: string };

export const sessionOrder: Record<string, number> = { "Oct/Nov": 0, "May/June": 1, March: 2, "Feb/March": 2 };

export function filterPhysicsPapers(papers: PhysicsPaper[], filters: PhysicsFilters) {
  return papers.filter(p => (!filters.year || String(p.year) === filters.year) && (!filters.session || p.session === filters.session) && (!filters.paper || String(p.paper) === filters.paper) && (!filters.variant || String(p.variant) === filters.variant)).slice().sort((a, b) => b.year - a.year || (sessionOrder[a.session] ?? 99) - (sessionOrder[b.session] ?? 99) || a.session.localeCompare(b.session) || a.paper - b.paper || (a.variant ?? 0) - (b.variant ?? 0) || a.paperCode.localeCompare(b.paperCode, undefined, { numeric: true }));
}
