"use client";
import {useEffect,useState} from "react";
import styles from "./PublicCommunityPreviewV1.module.css";

type Thread={id:string;storyTitle:string;author:string;text:string;replyCount?:number};

export default function PublicCommunityPreviewV1({language}:{language:"en"|"fr"}){
  const fr=language==="fr";
  const [threads,setThreads]=useState<Thread[]>([]);
  const [status,setStatus]=useState<"loading"|"ready"|"unavailable">("loading");
  useEffect(()=>{
    const controller=new AbortController();
    let active=true;
    async function load(){
      try{
        const response=await fetch("/api/public-community",{cache:"no-store",signal:controller.signal});
        const data=await response.json();
        if(!response.ok||data?.ok!==true||!Array.isArray(data.threads))throw new Error("Unavailable");
        if(active){setThreads(data.threads.filter((t:Thread)=>t&&typeof t.id==="string"&&typeof t.text==="string").slice(0,3));setStatus("ready");}
      }catch{if(active)setStatus("unavailable");}
    }
    void load();
    return()=>{active=false;controller.abort();};
  },[]);
  return <div className={styles.preview} data-public-community-preview="true">
    {threads.length>0?<div className={styles.feed}>
      {threads.map(thread=><article className={styles.entry} key={thread.id}>
        <strong>{thread.storyTitle}</strong>
        <small>{thread.author}{typeof thread.replyCount==="number"?` · ${thread.replyCount} ${fr?"réponses":"replies"}`:""}</small>
        <p>{thread.text}</p>
      </article>)}
    </div>:<p className={styles.status}>{status==="loading"?(fr?"Chargement…":"Loading…"):status==="unavailable"?(fr?"Aperçu indisponible.":"Preview unavailable."):(fr?"Aucun échange pour le moment.":"No conversations yet.")}</p>}
    <a className={styles.cta} href={`/community?lang=${language}`}>{fr?"Ouvrir les conversations":"Open Community Conversations"} →</a>
  </div>;
}
