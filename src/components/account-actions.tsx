"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from "react";

type AccountState="checking"|"guest"|"member"|"unavailable"|"public-learning";
const AccountContext=createContext<AccountState>("checking");
export function PublicMemberProvider({children}:{children:ReactNode}){
 const pathname=usePathname(),generation=useRef(0);
 const publicLearning = /^\/(courses|resources|roadmaps)(\/|$)/.test(pathname);
 const [state,setState]=useState<AccountState>("checking");
 useEffect(()=>{
  if (publicLearning) return;
  const controller=new AbortController();let alive=true;
  async function load(){
   const current=++generation.current;setState("checking");
   const latest=()=>alive&&!controller.signal.aborted&&current===generation.current;
   try{
    const response=await fetch('/api/member/session',{cache:"no-store",signal:controller.signal});
    const data=await response.json();
    if(!response.ok||typeof data.authenticated!=="boolean")throw new Error();
    if(latest())setState(data.authenticated?"member":"guest");
   }catch{if(latest())setState("unavailable");}
  }
  const visible=()=>{if(document.visibilityState==="visible")void load();};
  void load();document.addEventListener("visibilitychange",visible);window.addEventListener("pageshow",visible);
  return()=>{alive=false;controller.abort();document.removeEventListener("visibilitychange",visible);window.removeEventListener("pageshow",visible);};
 },[pathname, publicLearning]);
 return <AccountContext.Provider value={publicLearning ? "public-learning" : state}>{children}</AccountContext.Provider>;
}
export const usePublicAccount=()=>useContext(AccountContext);
export function MemberAction({guestLabel,memberLabel="My workspace",className,children}:{guestLabel:string;memberLabel?:string;className?:string;children?:ReactNode}){
 const state=usePublicAccount(),guest=state==="guest";
 if (state === "public-learning") return null;
 return <Link className={className} prefetch={false} href={guest?"/join":"/dashboard"} aria-busy={state==="checking"} title={state==="unavailable"?"Account check is unavailable; opening your workspace will retry it.":undefined}>
  {guest?guestLabel:state==="member"?memberLabel:"Open workspace"}{children}
 </Link>;
}
