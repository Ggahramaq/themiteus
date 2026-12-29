import { authMayBeAvailable } from "../lib/supabase/local-mode";
import type { Metadata } from "next";
import Dashboard from "./student-dashboard";
import DataScopeBoundary from "../lib/sync/scope-boundary";
import "./dashboard.css";

export const metadata: Metadata = { title: "Dashboard | Themiteus prep" };

export default function DashboardPage() {
  const localTest = authMayBeAvailable();
  return <DataScopeBoundary localTestPossible={localTest}><Dashboard /></DataScopeBoundary>;
}
