"use client";
import {useEffect,useState} from "react";
type Evaluation={state:"pending"}|{state:"rated";score:number};
export default function LiteraryEvaluationPending({language,storyId,fiveStars=false}:{language:"en"|"fr";storyId:string;fiveStars?:boolean}) {
 const [record,setRecord]=useState<{id:string;e:Evaluation}|null>(null);
 useEffect(()=>{
  if(!/^[a-f0-9]{24}$/i.test(storyId))return;
  let active=true;
  async function load(){
   try{
    const r=await fetch("/api/literary-evaluation?storyId="+encodeURIComponent(storyId),{cache:"no-store"});
    const j=await r.json(),e=j?.evaluation;
    if(!active)return;
    if(r.ok&&j?.ok===true&&(e?.state==="pending"||e?.state==="rated"&&typeof e.score==="number"&&Number.isFinite(e.score)&&e.score>=1&&e.score<=5))
      setRecord({id:storyId,e});
    else setRecord(null);
   }catch{if(active)setRecord(null);}
  }
  void load();window.addEventListener("pageshow",load);
  const refresh=window.setInterval(load,60000);
  return()=>{active=false;window.removeEventListener("pageshow",load);window.clearInterval(refresh);};
 },[storyId]);
 if(!/^[a-f0-9]{24}$/i.test(storyId))return null;
 const e=record?.id===storyId?record.e:null;
 const score=e?.state==="rated"?e.score:null;
 const fr=language==="fr";
 const starCount=fiveStars?5:1;
 const filledStars=score===null?0:fiveStars?Math.round(score):1;
 return <span data-literary-evaluation={score!==null?"rated":e?"pending":"unavailable"} style={{display:"flex",alignItems:"center",gap:6,color:"#53665b",fontSize:13,lineHeight:1.4,margin:"7px 0",fontWeight:500}}>
  <span aria-hidden="true" style={{display:"inline-flex",alignItems:"center",gap:2,flexShrink:0}}>
   {Array.from({length:starCount},(_,index)=><svg key={index} aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill={index<filledStars?"#906b30":"none"} stroke="#906b30" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>
   </svg>)}
  </span>
  {score!==null?<span aria-label={fr?"Note des lecteurs sur les extraits publiés":"Reader rating of released selections"}>{score.toLocaleString(fr?"fr-FR":"en-US",{minimumFractionDigits:1,maximumFractionDigits:1})}/5</span>:e?(fr?"Évaluation des lecteurs en cours":"Reader evaluations in progress"):(fr?"Évaluation des lecteurs":"Reader evaluations")}
 </span>;
}
