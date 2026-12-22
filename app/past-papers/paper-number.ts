export function paperNumber(paper: string | number, variant: string | number | null): string {
  return `${paper}${variant ?? ""}`;
}
