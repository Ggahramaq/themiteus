import type { Metadata } from "next";
import AccountWorkspace from "../account-workspace";
import "../dashboard.css";
import "../../auth/styles.css";
export const metadata: Metadata = {title:"Account | Themiteus prep"};
export default function DashboardAccountPage() {return <AccountWorkspace/>;}
