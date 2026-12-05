import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Physics_0625_PapaCambridge_All_Papers_2002-2026.json";
import schemes from "../../../../../Physics_0625_Mark_Schemes_PapaCambridge_2002-2026.json";
import exclusions from "../../../../../Physics_0625_Mark_Schemes_PapaCambridge_2002-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive code="0625" papers={matchMarkSchemes("0625", papers, schemes, exclusions)} />; }
