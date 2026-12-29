import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageDocument } from "./i18n/language";
import ScrollbarHover from "./scrollbar-hover";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Themiteus prep | Exam preparation made accessible",
  description: "Explore DİM Year 9 and Cambridge IGCSE revision resources, past papers and exam tools, including a Digital SAT score calculator.",
  openGraph: {
    title: "Themiteus Prep | Exam preparation made accessible",
    description: "Explore DİM Year 9 and Cambridge IGCSE revision resources, past papers and practical exam tools.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Themiteus Prep | Exam preparation made accessible",
    description: "Explore DİM Year 9 and Cambridge IGCSE revision resources, past papers and practical exam tools.",
  },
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
  return <html lang="en" className={geist.variable} data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem('themiteus-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}` }} /></head><body><LanguageDocument /><ScrollbarHover />{children}</body></html>;
}
