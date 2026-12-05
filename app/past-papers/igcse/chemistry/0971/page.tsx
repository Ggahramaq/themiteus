import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Chemistry_0971_PapaCambridge_All_Papers_2018-2026.json";
import schemes from "../../../../../Chemistry_0971_Mark_Schemes_PapaCambridge_2018-2026.json";
import exclusions from "../../../../../Chemistry_0971_Mark_Schemes_PapaCambridge_2018-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="chemistry" code="0971" papers={matchMarkSchemes("0971", papers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />; }
