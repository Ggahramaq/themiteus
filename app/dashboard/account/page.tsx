import { authMayBeAvailable } from "../../lib/supabase/local-mode";
import type { Metadata } from "next";
import AccountWorkspace from "../account-workspace";
import DataScopeBoundary from "../../lib/sync/scope-boundary";
import "../dashboard.css";
import "../../auth/styles.css";
export const metadata: Metadata = {title:"Account | Themiteus prep"};
export default function DashboardAccountPage() {const localTest = authMayBeAvailable();return <DataScopeBoundary localTestPossible={localTest}><AccountWorkspace/></DataScopeBoundary>;}
