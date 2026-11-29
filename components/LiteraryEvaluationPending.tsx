// Pending state only. A numerical score requires a verified cumulative summary.
export default function LiteraryEvaluationPending({ language }: { language: "en" | "fr" }) {
  return (
    <span data-literary-evaluation="pending" style={{display:"flex",alignItems:"center",gap:6,color:"#53665b",fontSize:13,lineHeight:1.4,margin:"7px 0",fontWeight:500}}>
      <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#906b30" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>
      </svg>
      {language === "fr" ? "Évaluation des lecteurs en cours" : "Reader evaluations in progress"}
    </span>
  );
}
