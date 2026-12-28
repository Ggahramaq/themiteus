import type { Metadata } from "next";
import AccountScreen from "./screen";
import "../auth/styles.css";
export const metadata: Metadata = { title: "Account | Themiteus prep" };
export default function AccountPage() { return <AccountScreen/>; }
