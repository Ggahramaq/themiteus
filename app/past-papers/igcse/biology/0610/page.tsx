import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Biology_0610_PapaCambridge_All_Papers_2002-2026.json";
import schemes from "../../../../../Biology_0610_Mark_Schemes_PapaCambridge_2002-2026.json";
import exclusions from "../../../../../Biology_0610_Mark_Schemes_PapaCambridge_2002-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="biology" code="0610" papers={matchMarkSchemes("0610", papers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />; }
