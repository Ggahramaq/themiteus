import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Biology_0970_PapaCambridge_All_Papers_2018-2026.json";
import schemes from "../../../../../Biology_0970_Mark_Schemes_PapaCambridge_2018-2026.json";
import exclusions from "../../../../../Biology_0970_Mark_Schemes_PapaCambridge_2018-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="biology" code="0970" papers={matchMarkSchemes("0970", papers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />; }
