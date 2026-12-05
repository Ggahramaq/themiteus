import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../Economics_0987_PapaCambridge_All_Papers_2020-2026.json";
import schemes from "../../../../../Economics_0987_Mark_Schemes_PapaCambridge_2020-2026.json";
import exclusions from "../../../../../Economics_0987_Mark_Schemes_PapaCambridge_2020-2026_missing.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="economics" code="0987" papers={matchMarkSchemes("0987", papers, schemes, exclusions)} markSchemesEnabled />; }
