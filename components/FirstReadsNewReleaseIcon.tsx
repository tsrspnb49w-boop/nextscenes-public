"use client";
import {useEffect,useState} from "react";
import styles from "./FirstReadsNewReleaseIcon.module.css";
import {isRecentFirstReadsRelease as recent,hasAcknowledgedRelease,acknowledgeRelease,isFirstReadsReadingLink,type FirstReadsRelease as Release} from "@/app/lib/firstReadsReleaseIndicatorV1";
const APP_ORIGINS=new Set(["https://app.nextscenes.org","https://staging.nextscenes.org","https://nextscenes-staging-frontend.onrender.com","https://nextscenes-frontend-web.onrender.com"]);
export default function FirstReadsNewReleaseIcon({storyId,href,language}:{storyId:string;href:string;language:"en"|"fr"}) {
  const [release,setRelease]=useState<Release|null>(null);
  const [read,setRead]=useState(false);
  const [ready,setReady]=useState(false);
  const [now,setNow]=useState(0);
  useEffect(()=>{
    let active=true;
    const load=async()=>{
      try {
        const r=await fetch("/api/first-reads-release-status?storyId="+encodeURIComponent(storyId),{cache:"no-store"});
        const j=await r.json();
        if(active)setRelease(previous=>{
          const next=r.ok&&j.ok?j.release:null;
          return previous?.serialNumber===next?.serialNumber&&previous?.authorizedAt===next?.authorizedAt?previous:next;
        });
      }catch{if(active)setRelease(null);}
      if(active)setNow(Date.now());
    };
    void load();
    const refresh=window.setInterval(load,60000);
    const tick=window.setInterval(()=>setNow(Date.now()),1000);
    window.addEventListener("pageshow",load);
    return()=>{active=false;clearInterval(refresh);clearInterval(tick);window.removeEventListener("pageshow",load);};
  },[storyId]);
  const number=release?.serialNumber;
  const authorizedAt=release?.authorizedAt;
  useEffect(()=>{
    setReady(false);setRead(false);
    if(!number||!authorizedAt||!recent({serialNumber:number,authorizedAt},Date.now()))return;
    let origin="";
    try{origin=new URL(href).origin;}catch{return;}
    if(!APP_ORIGINS.has(origin))return;
    const staging=location.hostname==="public-staging.nextscenes.org";
    if(staging!==(origin==="https://staging.nextscenes.org"||origin==="https://nextscenes-staging-frontend.onrender.com"))return;
    function check(){
      setRead(hasAcknowledgedRelease(storyId,number!,document,location.hostname));
      setReady(true);
    }
    function acknowledgeNavigation(e:MouseEvent){
      if(!e.isTrusted||e.defaultPrevented||(e.type==="auxclick"?e.button!==1:e.button!==0))return;
      const link=e.target instanceof Element?e.target.closest("a[href]"):null;
      if(!(link instanceof HTMLAnchorElement)||!isFirstReadsReadingLink(link.href,href,storyId))return;
      acknowledgeRelease(storyId,number!,document,location.hostname);
      check();
    }
    check();
    // Cookies do not emit storage events; check on return and while visible.
    const poll=window.setInterval(check,1000);
    window.addEventListener("pageshow",check);window.addEventListener("focus",check);
    document.addEventListener("visibilitychange",check);
    document.addEventListener("click",acknowledgeNavigation,true);
    document.addEventListener("auxclick",acknowledgeNavigation,true);
    return()=>{clearInterval(poll);window.removeEventListener("pageshow",check);window.removeEventListener("focus",check);document.removeEventListener("visibilitychange",check);document.removeEventListener("click",acknowledgeNavigation,true);document.removeEventListener("auxclick",acknowledgeNavigation,true);};
  },[storyId,href,number,authorizedAt]);
  if(!ready||read||!recent(release,now))return null;
  const label=language==="fr"?"Nouvel épisode à lire":"New serial available";
  return <a href={href} aria-label={label} className={styles.hitArea} data-first-reads-new-release="true"><span className={styles.badge}><svg aria-hidden="true" viewBox="0 0 40 40" width="20" height="20" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 16Q13 11 6 13v16q8-1 14 4 6-5 14-4V13q-7-2-14 3v17"/><path d="m32 2 1.6 5.4L39 9l-5.4 1.6L32 16l-1.6-5.4L25 9l5.4-1.6Z" fill="#fff" stroke="none"/></svg></span></a>;
}
