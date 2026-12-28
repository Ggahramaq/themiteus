import type { Metadata } from "next";
import AccountScreen from "./screen";
import DataScopeBoundary from "../lib/sync/scope-boundary";
import "../auth/styles.css";
export const metadata: Metadata = { title: "Account | Themiteus prep" };
export default function AccountPage() { const localTest = process.env.NODE_ENV === "development" && process.env.THEMITEUS_LOCAL_AUTH_TEST === "1"; return <DataScopeBoundary localTestPossible={localTest}><AccountScreen/></DataScopeBoundary>; }
