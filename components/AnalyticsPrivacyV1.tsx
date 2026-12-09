"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { KEY, isProduction, readChoice, saveChoice, stop, syncAnalytics } from "../lib/analyticsConsentV1.mjs";

export default function AnalyticsPrivacyV1({ standalone = false }: { standalone?: boolean }) {
  const path = usePathname() || "/";
  const fr = path === "/fr" || path.startsWith("/fr/");
  const [ready,setReady] = useState(false);
  const [choice,setChoice] = useState<"yes"|"no"|null>(null);
  const [savedNow,setSavedNow] = useState(false);
  const preferencesPath = fr ? "/fr/privacy-preferences" : "/privacy-preferences";
  const isPreferencesPage = path.replace(/\/+$/, "") === preferencesPath;
  const [error,setError] = useState(false);
  const [production,setProduction] = useState(false);
  useEffect(() => {
    const update = () => {
      const value = readChoice(window);
      setChoice(value);
      setProduction(isProduction(window));
      setReady(true);
      if (!standalone) syncAnalytics(window,path);
    };
    const onStorage = (event: StorageEvent) => { if (event.key === KEY || event.key === null) update(); };
    update();
    const timer = window.setInterval(update,60000);
    window.addEventListener("storage",onStorage);
    window.addEventListener("ns:analytics-preference-changed",update);
    window.addEventListener("pageshow",update);
    document.addEventListener("visibilitychange",update);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("storage",onStorage);
      window.removeEventListener("ns:analytics-preference-changed",update);
      window.removeEventListener("pageshow",update);
      document.removeEventListener("visibilitychange",update);
    };
  },[path,standalone]);

  function choose(value: "yes"|"no") {
    if (value === "no") stop(window);
    const saved = saveChoice(window,value);
    if (!saved) { stop(window); setError(true); setSavedNow(false); setChoice(null); return; }
    setChoice(value); setError(false); setSavedNow(true);
    syncAnalytics(window,path);
    window.dispatchEvent(new Event("ns:analytics-preference-changed"));
  }

  const policyPath = fr ? "/fr/privacy" : "/privacy";
  const footerLink = <Link href={preferencesPath} className="ns-footer-link">{fr ? "Préférences de confidentialité" : "Privacy preferences"}</Link>;
  if (!ready) return standalone ? <p role="status">{fr ? "Chargement de vos préférences…" : "Loading your preferences…"}</p> : footerLink;
  const panel = (
    <section aria-label={fr ? "Préférences de confidentialité" : "Privacy preferences"} style={{
      ...(standalone ? {width:"100%",maxWidth:640} : {
        position:"fixed",bottom:"max(12px, env(safe-area-inset-bottom))",left:"max(12px, env(safe-area-inset-left))",
        width:"min(340px, calc(100% - 24px))",maxHeight:"calc(100dvh - 32px)",overflowY:"auto",zIndex:1000,
        boxShadow:"0 5px 24px rgba(15,60,45,.12)",fontSize:"0.85rem"
      }),
      boxSizing:"border-box",background:"#FAF8F2",color:"#173d32",border:"1px solid #D7E1D8",borderRadius:12,
      padding:standalone ? 20 : 12,lineHeight:1.5
    }}>
      {standalone ? <h2 className="ns-h2" style={{marginTop:0}}>{fr ? "Statistiques facultatives" : "Optional analytics"}</h2> : <strong>{fr ? "Vos préférences" : "Your privacy choices"}</strong>}
      {standalone && !error && <p role="status" style={{margin:"6px 0"}}>{savedNow ? (fr ? "Préférence enregistrée. " : "Preference saved. ") : ""}{choice === "yes" ? (fr ? "Statistiques facultatives : activées." : "Optional analytics: on.") : choice === "no" ? (fr ? "Statistiques facultatives : désactivées." : "Optional analytics: off.") : (fr ? "Aucun choix enregistré. Les statistiques sont désactivées." : "No choice saved. Analytics are off.")}</p>}
      <p style={{margin:"6px 0 12px"}}>{fr
        ? "Avec votre accord, Google Analytics utilise des cookies facultatifs pour nous aider à comprendre la fréquentation du site et à améliorer NextScenes. Votre choix ne change pas votre accès."
        : "With your permission, Google Analytics uses optional cookies to help us understand visits and improve NextScenes. Your choice does not affect your access."}{" "}
        <Link href={policyPath} style={{color:"#175b43",textDecoration:"underline"}}>{fr ? "En savoir plus" : "Learn more"}</Link>
      </p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8}}>
        <button type="button" className="ns-btn ns-btn-ghost" style={{width:"100%",minHeight:44,padding:"6px 8px",whiteSpace:"normal"}} onClick={()=>choose("yes")}>{fr ? "Accepter" : "Accept"}</button>
        <button type="button" className="ns-btn ns-btn-ghost" style={{width:"100%",minHeight:44,padding:"6px 8px",whiteSpace:"normal"}} onClick={()=>choose("no")}>{fr ? "Refuser" : "Decline"}</button>
      </div>
      {!production && <p style={{margin:"8px 0 0",fontSize:"0.75rem"}}>{fr ? "Mode test : aucune mesure envoyée." : "Test mode: no analytics sent."}</p>}
      {error && <p role="alert">{fr ? "Préférence non enregistrée. Les statistiques restent désactivées." : "Preference could not be saved. Analytics remain off."}</p>}
    </section>
  );
  if (standalone) return panel;
  return <>{footerLink}{!isPreferencesPage && choice === null && createPortal(panel,document.body)}</>;
}
