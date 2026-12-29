import type { Metadata } from "next";
import SiteHeader from "../site-header";
import PrivacyNotice from "./privacy-notice";
import "./privacy.css";

export const metadata: Metadata = {title:"Privacy notice | Themiteus Prep"};
export default function PrivacyPage(){return <><SiteHeader/><PrivacyNotice/></>;}
