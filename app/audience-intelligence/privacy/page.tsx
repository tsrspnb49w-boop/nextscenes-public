import Link from "next/link";
import { buildMetadata } from "@/app/seo";

export const metadata = buildMetadata({
  title: "Audience Intelligence Privacy Notice | NextScenes",
  description: "NextScenes Audience Intelligence is a private administrative reporting service for understanding audience activity, search visibility, content performance and engagement. It is operated by NextScenes for its authorised administrator, not offered as a public reporting application.",
  path: "/audience-intelligence/privacy",
  locale: "en",
  noIndex: true,
  languages: { en: "/audience-intelligence/privacy", fr: "/fr/audience-intelligence/privacy" },
});

const sections = [
  [
    "Google data and permissions",
    "With the administrator’s authorisation, the service reads aggregate reports from the NextScenes Google Analytics and Google Search Console properties. Reports may include user and session counts, approximate country, acquisition channels, hostnames, page paths, event counts, search queries, clicks, impressions and search positions. It uses the administrator’s Google account email address to deliver reports to that account and permissions to make API requests and schedule reports. It does not request access to the administrator’s inbox or retrieve passwords, reader profiles or private manuscripts through the reporting script."
  ],
  [
    "Purpose and limits",
    "Reports support internal audience measurement, accessibility, literary discovery and content planning. They are not intended for sale, personalised advertising, individual profiling or identifying visitors. This reporting service does not change the platform’s existing visitor analytics consent settings."
  ],
  [
    "Processing, storage and sharing",
    "Google Apps Script retrieves the reports using OAuth and sends them to the authorised administrator’s Google mailbox. A selected aggregate snapshot is also sent to the NextScenes server over an authenticated, encrypted connection for viewing in the admin console. This snapshot excludes raw reports, search queries, unapproved page paths, individual identifiers and Google tokens. Testing and production databases are separate. Reports can be reviewed by the administrator and, with authorisation, analysed using ChatGPT through a connected Gmail account. External analysis must be limited to necessary reporting information and is subject to applicable Google data-use requirements. Search queries and page paths can occasionally contain identifying information; such information must not be disclosed unnecessarily or used to identify a visitor."
  ],
  [
    "Retention and deletion",
    "Reports are retained in the administrator’s mailbox for operational analysis and historical comparison. A fixed automated deletion period for email reports has not yet been implemented. Within NextScenes, each environment retains only the latest aggregate snapshot, replaced when a newer report arrives. It becomes inaccessible 21 days after the reporting week ends and is automatically expired by the database. The administrator can delete reports from the mailbox and manage or delete any copies held in other authorised services using their respective controls. Google’s own retention settings and policies apply to data held by Google."
  ],
  [
    "Security and revocation",
    "The script uses Google OAuth for access to Google data. Delivery to NextScenes uses a separate secret held in protected script and server settings, never included in reports. The console is restricted to authenticated administrators. Delivery can be disabled at the server and the secret revoked. Access is intended for the authorised administrator. The administrator can stop scheduled reports by deleting the Apps Script trigger and revoke access in Google Account security settings. Revocation stops future authorised retrieval; it does not automatically erase previously generated reports."
  ],
  [
    "Google data-use requirements",
    "NextScenes is committed to handling information received through Google APIs in accordance with the Google API Services User Data Policy, including applicable Limited Use requirements. Additional uses or transfers must be assessed and authorised before being introduced."
  ],
  [
    "Contact",
    "For questions or requests about this service, contact support@nextscenes.org."
  ]
];

export default function AudienceIntelligencePrivacy() {
  return (
    <div className="ns-page">
      <h1 className="ns-h1">Audience Intelligence Privacy Notice</h1>
      <section className="ns-section ns-paper" style={{ marginTop: 18 }}>
        <p className="ns-p">NextScenes Audience Intelligence is a private administrative reporting service for understanding audience activity, search visibility, content performance and engagement. It is operated by NextScenes for its authorised administrator, not offered as a public reporting application.</p>
        {sections.map(([heading, copy]) => (
          <section key={heading}>
            <h2 className="ns-h2">{heading}</h2>
            <p className="ns-p">{copy}</p>
          </section>
        ))}
        <p className="ns-p"><a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener noreferrer" target="_blank">Google API Services User Data Policy</a></p>
        <p className="ns-p"><Link href="/privacy">Main NextScenes privacy policy</Link></p>
        <p className="ns-p"><Link href="/fr/audience-intelligence/privacy" lang="fr">Version française</Link></p>
      </section>
    </div>
  );
}
