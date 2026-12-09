import Link from "next/link";
import AnalyticsPrivacyV1 from "@/components/AnalyticsPrivacyV1";
import { buildMetadata } from "@/app/seo";

export const metadata = buildMetadata({
  title: "Préférences de confidentialité | NextScenes",
  description: "Choisissez vos préférences de statistiques facultatives sur NextScenes.",
  path: "/fr/privacy-preferences",
  locale: "fr",
  noIndex: true,
  languages: { en: "/privacy-preferences", fr: "/fr/privacy-preferences" },
});

export default function PrivacyPreferencesPage() {
  return (
    <div className="ns-page">
      <h1 className="ns-h1">Préférences de confidentialité</h1>
      <section className="ns-section ns-paper" style={{ marginTop:18,maxWidth:500 }}>
        <AnalyticsPrivacyV1 standalone />
        <p className="ns-p" style={{fontSize:"0.875rem",marginTop:12}}><Link href="/fr">Retour à l’accueil</Link></p>
      </section>
    </div>
  );
}
