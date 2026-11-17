import type { Metadata } from "next";
import Dashboard from "./student-dashboard";
import "./dashboard.css";

export const metadata: Metadata = { title: "Dashboard | Themiteus prep" };

export default function DashboardPage() {
  return <Dashboard />;
}
