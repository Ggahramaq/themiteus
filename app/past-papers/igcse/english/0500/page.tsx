import PhysicsArchive from "../../../physics-archive";
import papers from "../../../../../English_0500_PapaCambridge_Papers_2002-2026.json";
import schemes from "../../../../../English_0500_PapaCambridge_Mark_Schemes_2002-2026.json";
import { matchMarkSchemes } from "../../../physics-data";

export default function Page() { return <PhysicsArchive subject="english" code="0500" papers={matchMarkSchemes("0500", papers, schemes)} markSchemesEnabled />; }
