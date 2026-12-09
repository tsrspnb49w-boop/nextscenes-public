import Link from "next/link";
import AnalyticsPrivacyV1 from "@/components/AnalyticsPrivacyV1";
import { buildMetadata } from "@/app/seo";

export const metadata = buildMetadata({
  title: "Privacy preferences | NextScenes",
  description: "Manage your optional analytics preferences on NextScenes.",
  path: "/privacy-preferences",
  locale: "en",
  noIndex: true,
  languages: { en: "/privacy-preferences", fr: "/fr/privacy-preferences" },
});

export default function PrivacyPreferencesPage() {
  return (
    <div className="ns-page">
      <h1 className="ns-h1">Privacy preferences</h1>
      <p className="ns-subtitle">Your choice, at any time.</p>
      <section className="ns-section ns-paper" style={{ marginTop:18 }}>
        <p className="ns-p">You can read, write and explore NextScenes regardless of your choice about optional analytics. You can change your preference at any time.</p>
        <AnalyticsPrivacyV1 standalone />
        <h2 className="ns-h2">Essential cookies</h2>
        <p className="ns-p">Cookies needed for sign-in and security are separate from optional analytics cookies.</p>
        <p className="ns-p"><Link href="/privacy">Read our Privacy Policy</Link></p>
        <p className="ns-p"><Link href="/">Return to the homepage</Link></p>
      </section>
    </div>
  );
}
