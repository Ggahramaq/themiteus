import PhysicsArchive from "../../../physics-archive";
import { matchMarkSchemes } from "../../../physics-data";
import papers from "../../../../../English_0990_PapaCambridge_Papers_2019-2026.json";
import schemes from "../../../../../English_0990_PapaCambridge_Mark_Schemes_2019-2026.json";

export default function Page() { return <PhysicsArchive subject="english" code="0990" papers={matchMarkSchemes("0990", papers, schemes)} markSchemesEnabled />; }
