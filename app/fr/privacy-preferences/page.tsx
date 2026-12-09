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
      <p className="ns-subtitle">Votre choix, à tout moment.</p>
      <section className="ns-section ns-paper" style={{ marginTop:18 }}>
        <p className="ns-p">Vous pouvez lire, écrire et explorer NextScenes quel que soit votre choix concernant les statistiques facultatives. Vous pouvez modifier votre préférence à tout moment.</p>
        <AnalyticsPrivacyV1 standalone />
        <h2 className="ns-h2">Cookies nécessaires</h2>
        <p className="ns-p">Les cookies nécessaires à la connexion et à la sécurité sont distincts des cookies statistiques facultatifs.</p>
        <p className="ns-p"><Link href="/fr/privacy">Lire notre politique de confidentialité</Link></p>
        <p className="ns-p"><Link href="/fr">Retour à l’accueil</Link></p>
      </section>
    </div>
  );
}
