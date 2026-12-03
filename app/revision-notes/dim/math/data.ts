export const basePath = "/revision-notes/dim/math";

const entries = [
  ["natural-numbers", "Natural numbers, factors, HCF and LCM"],
  ["fractions-and-decimals", "Fractions, decimals and work rates"],
  ["ratio-and-percentages", "Ratio, proportion, percentages and mixtures"],
  ["real-numbers", "Real numbers and standard form"],
  ["polynomials", "Algebraic expressions and polynomials"],
  ["factorisation", "Factorisation and completing the square"],
  ["roots-and-exponents", "Roots, surds and exponents"],
  ["equations", "Equations in one variable"],
  ["simultaneous-equations", "Simultaneous equations"],
  ["inequalities", "Inequalities and intervals"],
  ["sets", "Sets and probability"],
  ["functions", "Functions and graphs"],
  ["geometry-basics", "Basic geometry and angles"],
  ["circles", "Circles"],
  ["triangles", "Triangles and right-triangle trigonometry"],
  ["quadrilaterals", "Quadrilaterals and polygons"],
  ["areas", "Areas of plane shapes"],
  ["solids", "Volume and surface area"],
] as const;

export const topics = entries.map(([slug, title], index) => ({ slug, title, number: index + 1 }));
