import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageDocument } from "./i18n/language";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Themiteus prep | Exam preparation made accessible",
  description: "Clear, thoughtful preparation for DIM, IGCSE and Digital SAT.",
  icons: {
    icon: [
      {
        url: "/assets/themiteus-favicon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={geist.variable} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem('themiteus-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}` }} /></head><body><LanguageDocument />{children}</body></html>;
}
