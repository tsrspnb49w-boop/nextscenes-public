import { buildMetadata } from "@/app/seo";
// app/terms/page.tsx
// Build: 2026-12-public-terms-v2

export const metadata = buildMetadata({
  title: "Terms of Service | NextScenes",
  description: "Terms of Service for the NextScenes platform.",
  path: "/terms",
  locale: "en",
  languages: { en: "/terms", fr: "/fr/terms" },
});

export default function TermsPage() {
  return (
    <main className="ns-page">
      <h1 className="ns-h1">Terms of Service</h1>

      <p className="ns-subtitle">NextScenes platform</p>

      <section className="ns-section ns-paper" style={{ marginTop: 18 }}>
        <p className="ns-p">
          <strong>Last updated:</strong> 9 December 2026
        </p>

        <h2 className="ns-h2">1. Introduction</h2>
        <p className="ns-p">
          NextScenes is a platform for reading, creative writing and collaborative storytelling. By accessing or using the platform, you agree to these Terms of Service. Features may change, improve, or be removed as the platform develops.
        </p>

        <h2 className="ns-h2">2. Platform access</h2>
        <p className="ns-p">
          The public website is open to readers and visitors. Some application features require registration or appropriate permissions. Access may be restricted, revoked or modified in accordance with these Terms. We may adjust platform structure, writing modes and access permissions as the platform evolves.
        </p>

        <h2 className="ns-h2">3. User responsibilities</h2>
        <p className="ns-p">
          You agree to provide accurate account information, respect community
          standards, and not attempt to bypass role-based permissions. You are
          responsible for the content you create or submit.
        </p>

        <h2 className="ns-h2">4. Intellectual property</h2>
        <p className="ns-p">
          Writers retain ownership of the stories and scenes they create. By
          posting content on NextScenes, you grant the platform a limited license
          to display your content within the platform, preserve accepted canon
          decisions, and archive proposal and governance records. NextScenes does
          not claim ownership of your creative work.
        </p>

        <h2 className="ns-h2">5. Platform governance</h2>
        <p className="ns-p">
          NextScenes uses structured writing modes (Solo, Collaborative, Group
          Open, Group Closed). Each mode has defined authority and decision
          rules. Accepted canon decisions are recorded and preserved.
        </p>

        <h2 className="ns-h2">6. Prohibited conduct</h2>
        <p className="ns-p">
          You may not harass other users, impersonate others, attempt unauthorized
          access, exploit vulnerabilities, or interfere with platform stability.
          Access may be suspended for violations.
        </p>

        <h2 className="ns-h2">7. Availability</h2>
        <p className="ns-p">
          The platform is provided “as is.” We do not guarantee continuous
          availability, permanent storage, or error-free performance.
        </p>

        <h2 className="ns-h2">8. Termination</h2>
        <p className="ns-p">
          We may suspend or terminate access if these Terms are violated, platform
          security is threatened, or access arrangements are restructured.
        </p>

        <h2 className="ns-h2">9. Changes</h2>
        <p className="ns-p">
          These Terms may be updated as the platform evolves. Continued use of the platform
          indicates acceptance of updates.
        </p>

        <h2 className="ns-h2">10. Contact</h2>
        <p className="ns-p">
          For questions regarding these Terms, contact <a href="mailto:support@nextscenes.org">support@nextscenes.org</a>.
        </p>
      </section>


        {/* NEXTSCENES_LEGAL_NOTICE_START */}
        <div className="gincoLegalNotice" aria-label="Legal business information">
          <p>Legal notice: NextScenes is owned and operated by <strong>GINCO GROUP SARL</strong>. Registered office: Quartier HAMDALLAYE ACI 2000, Immeuble PACIFIC, Bamako, Mali.</p>
        </div>
        {/* NEXTSCENES_LEGAL_NOTICE_END */}

</main>
  );
}
