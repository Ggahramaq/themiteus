import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Physics_0972_PapaCambridge_All_Papers_2018-2026.json";
import schemes from "../../../../../Physics_0972_Mark_Schemes_PapaCambridge_2018-2026.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive code="0972" papers={matchMarkSchemes("0972", papers, schemes)} />; }
