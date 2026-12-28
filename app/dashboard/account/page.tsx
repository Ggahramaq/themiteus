import type { Metadata } from "next";
import AccountWorkspace from "../account-workspace";
import DataScopeBoundary from "../../lib/sync/scope-boundary";
import "../dashboard.css";
import "../../auth/styles.css";
export const metadata: Metadata = {title:"Account | Themiteus prep"};
export default function DashboardAccountPage() {const localTest = process.env.NODE_ENV === "development" && process.env.THEMITEUS_LOCAL_AUTH_TEST === "1";return <DataScopeBoundary localTestPossible={localTest}><AccountWorkspace/></DataScopeBoundary>;}
