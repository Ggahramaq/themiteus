import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Economics_0455_PapaCambridge_All_Papers_2002-2026.json";
import schemes from "../../../../../Economics_0455_Mark_Schemes_PapaCambridge_2002-2026.json";
import exclusions from "../../../../../Economics_0455_Mark_Schemes_PapaCambridge_2002-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="economics" code="0455" papers={matchMarkSchemes("0455", papers, schemes, exclusions)} markSchemesEnabled />; }
