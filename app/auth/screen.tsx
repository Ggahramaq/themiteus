"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../i18n/language";
import { useLocalAuthTest } from "../lib/supabase/use-local-auth";
import { startOAuth } from "../lib/supabase/oauth-providers";
import ThemeToggle from "../theme-toggle";
import LanguageSelector from "../language-selector";

const copy = {
 en: {title:"Your learning, in one place.",intro:"Sign in with a connected account or continue exploring as a guest.",google:"Continue with Google",github:"Continue with GitHub",busy:"Connecting...",error:"We could not start sign-in. Please try again.",callback:"Sign-in could not be completed. Please try again.",disabled:"Sign-in is temporarily unavailable while account security is reviewed. You can continue as a guest.",guest:"Continue as a guest",back:"Return to website",local:"Study data currently stays on this device; cloud sync is not available yet."},
 ru: {title:"Ваша учёба в одном месте.",intro:"Войдите через подключённую учётную запись или продолжайте как гость.",google:"Продолжить с Google",github:"Продолжить с GitHub",busy:"Подключаемся...",error:"Не удалось начать вход. Попробуйте ещё раз.",callback:"Не удалось завершить вход. Попробуйте ещё раз.",disabled:"Вход временно недоступен, пока проверяется безопасность аккаунтов. Вы можете продолжить как гость.",guest:"Продолжить как гость",back:"Вернуться на сайт",local:"Учебные данные пока хранятся на этом устройстве; облачная синхронизация ещё недоступна."},
 az: {title:"Təhsiliniz bir məkanda.",intro:"Bağlı hesabınızla daxil olun və ya qonaq kimi davam edin.",google:"Google ilə davam et",github:"GitHub ilə davam et",busy:"Qoşulur...",error:"Daxil olmanı başlatmaq mümkün olmadı. Yenidən cəhd edin.",callback:"Daxil olmanı tamamlamaq mümkün olmadı. Yenidən cəhd edin.",disabled:"Hesab təhlükəsizliyi yoxlanılarkən giriş müvəqqəti bağlıdır. Qonaq kimi davam edə bilərsiniz.",guest:"Qonaq kimi davam et",back:"Sayta qayıt",local:"Təhsil məlumatları hazırda bu cihazda saxlanılır; bulud sinxronizasiyası hələ mövcud deyil."},
};
export default function AuthScreen() {
 const {language}=useLanguage(); const text=copy[language]; const [error,setError]=useState(""); const [busy,setBusy]=useState(false);const enabled=useLocalAuthTest();

 useEffect(()=>{if(new URLSearchParams(window.location.search).get("error")!=="callback")return;const id=window.setTimeout(()=>setError(text.callback),0);return()=>clearTimeout(id);},[text.callback]);
 async function login(){setBusy(true);setError("");try{const next=new URLSearchParams(window.location.search).get("next")??"/dashboard/account";const result=await startOAuth("google",next);if(result.error)throw result.error;}catch{setError(text.error);setBusy(false);}}
 const recovery={en:"Your session has ended. Please sign in again to continue.",ru:"Сеанс завершён. Войдите снова, чтобы продолжить.",az:"Sessiyanız başa çatdı. Davam etmək üçün yenidən daxil olun."};
 const [expired,setExpired]=useState(false);
 useEffect(()=>{if(new URLSearchParams(window.location.search).get("session")==="expired")setTimeout(()=>setExpired(true),0);},[]);
 return <main className="auth-page"><header className="auth-top"><Link href="/" className="auth-back"><ArrowLeft size={16}/>{text.back}</Link><div><ThemeToggle/><LanguageSelector/></div></header><section className="auth-panel"><div className="auth-brand">Themiteus <span>prep</span></div><h1>{text.title}</h1><p>{text.intro}</p>{expired&&<p role="status" className="auth-notice">{recovery[language]}</p>}{enabled?<div className="auth-actions"><button disabled={busy} onClick={login}>{busy?text.busy:text.google}</button></div>:<p className="auth-notice">{text.disabled}</p>}{error&&<p role="alert" className="auth-error">{error}</p>}<Link className="auth-guest" href="/dashboard">{text.guest} →</Link></section></main>;
}
