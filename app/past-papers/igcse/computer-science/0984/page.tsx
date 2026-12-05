import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Computer_Science_0984_PapaCambridge_All_Papers_2019-2026.json";
import schemes from "../../../../../Computer_Science_0984_Mark_Schemes_PapaCambridge_2019-2026.json";
import exclusions from "../../../../../Computer_Science_0984_Mark_Schemes_PapaCambridge_2019-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="computer-science" code="0984" papers={matchMarkSchemes("0984", papers, schemes, exclusions, { requireMatches: true })} markSchemesEnabled />; }
