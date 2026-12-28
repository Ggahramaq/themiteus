import type { Metadata } from "next";
import Dashboard from "./student-dashboard";
import DataScopeBoundary from "../lib/sync/scope-boundary";
import "./dashboard.css";

export const metadata: Metadata = { title: "Dashboard | Themiteus prep" };

export default function DashboardPage() {
  const localTest = process.env.NODE_ENV === "development" && process.env.THEMITEUS_LOCAL_AUTH_TEST === "1";
  return <DataScopeBoundary localTestPossible={localTest}><Dashboard /></DataScopeBoundary>;
}
