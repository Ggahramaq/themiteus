"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, ClipboardList, LayoutGrid, Settings } from "lucide-react";
import { useLanguage } from "../i18n/language";
import AccountScreen from "../account/screen";
import ThemeToggle from "../theme-toggle";
import LanguageSelector from "../language-selector";
export default function AccountWorkspace(){
 const {language}=useLanguage();const labels={en:{dashboard:"Dashboard",notes:"Revision notes",papers:"Past papers",account:"Account"},ru:{dashboard:"Панель",notes:"Конспекты",papers:"Прошлые экзамены",account:"Аккаунт"},az:{dashboard:"İdarə paneli",notes:"Dərs qeydləri",papers:"Keçmiş imtahanlar",account:"Hesab"}}[language];
 return <div className="workspace account-workspace"><aside className="ws-sidebar"><div className="ws-brand"><Link className="brand-logo brand-logo-themed ws-brand-logo" href="/" aria-label="Themiteus prep"><Image className="brand-logo-light" src="/assets/themiteus-prep-logo.png" alt="" width={2172} height={724} sizes="150px"/><Image className="brand-logo-dark" src="/assets/themiteus-prep-logo-dark.png" alt="" width={2172} height={724} sizes="150px"/></Link></div><nav><Link href="/dashboard"><LayoutGrid size={18}/><span>{labels.dashboard}</span></Link><Link href="/revision-notes"><BookOpen size={18}/><span>{labels.notes}</span></Link><Link href="/past-papers"><ClipboardList size={18}/><span>{labels.papers}</span></Link><Link href="/dashboard/account" aria-current="page"><Settings size={18}/><span>{labels.account}</span></Link></nav></aside><div className="ws-body"><header className="ws-top"><Link href="/dashboard" className="ws-link"><ArrowLeft size={16}/>{labels.dashboard}</Link><div className="ws-top-spacer"/><ThemeToggle/><LanguageSelector/></header><main className="ws-main"><div className="ws-header"><h1>{labels.account}</h1></div><div className="ws-account-grid"><AccountScreen embedded/></div></main></div></div>;
}
