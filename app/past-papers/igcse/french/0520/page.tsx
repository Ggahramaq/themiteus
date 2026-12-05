import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../French_0520_PapaCambridge_All_Papers_2002-2026.json";
import schemes from "../../../../../French_0520_Mark_Schemes_PapaCambridge_2002-2026.json";
import exclusions from "../../../../../French_0520_Mark_Schemes_PapaCambridge_2002-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="french" code="0520" papers={matchMarkSchemes("0520", papers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />; }
