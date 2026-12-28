import type { Metadata } from "next";
import AuthScreen from "./screen";
import "./styles.css";
export const metadata: Metadata = { title: "Sign in | Themiteus prep" };
export default function AuthPage() { return <AuthScreen />; }
