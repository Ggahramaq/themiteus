import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Computer_Science_0478_PapaCambridge_All_Papers_2015-2026.json";
import schemes from "../../../../../Computer_Science_0478_Mark_Schemes_PapaCambridge_2015-2026.json";
import exclusions from "../../../../../Computer_Science_0478_Mark_Schemes_PapaCambridge_2015-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="computer-science" code="0478" papers={matchMarkSchemes("0478", papers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />; }
