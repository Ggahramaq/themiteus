import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Mathematics_0980_Extended_PapaCambridge_2019-2026.json";
import schemes from "../../../../../Mathematics_0980_Extended_Mark_Schemes_PapaCambridge_2019-2026.json";
import exclusions from "../../../../../Mathematics_0980_Extended_Mark_Schemes_PapaCambridge_2019-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() {
  const extendedPapers = papers.filter(paper => paper.paper === 2 || paper.paper === 4);
  return <PhysicsArchive subject="maths" code="0980" papers={matchMarkSchemes("0980", extendedPapers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />;
}
