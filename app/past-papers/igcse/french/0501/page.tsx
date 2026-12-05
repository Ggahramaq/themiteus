import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../French_0501_PapaCambridge_All_Papers_2004-2026.json";
import schemes from "../../../../../French_0501_Mark_Schemes_PapaCambridge_2004-2026.json";
import exclusions from "../../../../../French_0501_Mark_Schemes_PapaCambridge_2004-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="french" code="0501" papers={matchMarkSchemes("0501", papers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />; }
