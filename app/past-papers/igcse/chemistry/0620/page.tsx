import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Chemistry_0620_PapaCambridge_All_Papers_2002-2026.json";
import schemes from "../../../../../Chemistry_0620_Mark_Schemes_PapaCambridge_2002-2026.json";
import exclusions from "../../../../../Chemistry_0620_Mark_Schemes_PapaCambridge_2002-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="chemistry" code="0620" papers={matchMarkSchemes("0620", papers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />; }
