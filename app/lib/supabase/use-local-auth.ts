"use client";
import { useEffect, useState } from "react";
export function useLocalAuthTest() {
 const [enabled,setEnabled] = useState(false);
 useEffect(()=>{const controller=new AbortController();fetch("/api/auth/config",{cache:"no-store",signal:controller.signal}).then((r)=>r.ok?r.json():null).then((body)=>{if(!controller.signal.aborted)setEnabled(body?.enabled===true);}).catch(()=>{});return()=>controller.abort();},[]);
 return enabled;
}
