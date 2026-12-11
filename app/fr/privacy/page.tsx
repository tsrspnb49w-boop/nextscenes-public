import { buildMetadata } from "@/app/seo";
// app/fr/privacy/page.tsx
// Build: 2026-12-public-privacy-fr-v2

export const metadata = buildMetadata({
  title: "Politique de confidentialité | NextScenes",
  description: "Politique de confidentialité de la plateforme NextScenes.",
  path: "/fr/privacy",
  locale: "fr",
  languages: { en: "/privacy", fr: "/fr/privacy" },
});

export default function PrivacyFrPage() {
  return (
    <main className="ns-page">
      <h1 className="ns-h1">Politique de Confidentialité</h1>

      <p className="ns-subtitle">Plateforme NextScenes</p>

      <section className="ns-section ns-paper" style={{ marginTop: 18 }}>
        <p className="ns-p">
          <strong>Dernière mise à jour :</strong> 9 décembre 2026
        </p>

        <p className="ns-p"><strong><a href="/fr/audience-intelligence/privacy" style={{ color:"#175b43",textDecoration:"underline" }}>Notice de confidentialité de NextScenes Audience Intelligence</a></strong></p>

        <h2 className="ns-h2">1. Présentation</h2>
        <p className="ns-p">
          NextScenes respecte la vie privée de ses utilisateurs. Nous collectons les informations nécessaires au fonctionnement et à la protection de la plateforme, comme indiqué ci-dessous.
        </p>

        <h2 className="ns-h2">2. Données collectées</h2>
        <p className="ns-p">
          Nous pouvons collecter l’adresse e-mail, le nom d’utilisateur, le rôle
          du compte, le contenu publié (histoires, scènes, retours), ainsi que des
          journaux techniques liés à la stabilité. Nous ne vendons aucune donnée.
        </p>

        <h2 className="ns-h2">3. Utilisation des données</h2>
        <p className="ns-p">
          Les données sont utilisées pour faire fonctionner la plateforme, gérer
          les modes d’écriture et la gouvernance, répondre aux retours des utilisateurs,
          améliorer la stabilité et surveiller la sécurité.
        </p>

        <h2 className="ns-h2">4. Visibilité du contenu</h2>
        <p className="ns-p">
          Le contenu peut être visible par les participants et lecteurs selon les
          paramètres de l’histoire. Les administrateurs peuvent consulter le
          contenu pour modération et sécurité. Conservez des sauvegardes indépendantes de vos œuvres importantes.
        </p>

        <h2 className="ns-h2">5. Stockage</h2>
        <p className="ns-p">
          Les données sont stockées via des services d’hébergement standards.
          Aucun service en ligne ne peut garantir l’absence de perte de données. Conservez
          des sauvegardes personnelles.
        </p>

        <h2 className="ns-h2">6. Cookies et sessions</h2>
        <p className="ns-p">
          NextScenes utilise des cookies de session pour maintenir la connexion et
          sécuriser l’authentification. Sur le site public, Google Analytics mesure de manière facultative les visites, la région géographique approximative, les appareils, les navigateurs et les sources de trafic uniquement après votre accord explicite. Des cookies statistiques sont utilisés et des données de mesure sont transmises à Google, qui peut les traiter hors de votre pays. La personnalisation publicitaire et Google Signals ne sont pas activés. Le refus ne limite pas l’accès. Vous pouvez modifier votre choix dans les Préférences de confidentialité en bas du site public ; votre choix est conservé dans le navigateur pendant 180 jours au maximum. Le retrait arrête les mesures futures sans effacer les données déjà collectées. Les statistiques de l’application sont suspendues ; les statistiques de lecture, distinctes, restent désactivées. Voir la <a href="https://policies.google.com/privacy?hl=fr" target="_blank" rel="noopener noreferrer">politique de confidentialité de Google</a>.
        </p>

        <h2 className="ns-h2">7. Suppression</h2>
        <p className="ns-p">
          Vous pouvez demander la suppression de votre compte en écrivant à <a href="mailto:support@nextscenes.org">support@nextscenes.org</a>. Les données du compte seront supprimées ou anonymisées après une demande valide, sous réserve des données dont la conservation est nécessaire. Certains éléments du canon collaboratif publié peuvent être conservés pour préserver l’intégrité des histoires. Consultez nos <a href="/data-deletion" lang="en">instructions de suppression des données (en anglais)</a>, notamment pour les données de connexion Facebook.
        </p>

        <h2 className="ns-h2">8. Sécurité</h2>
        <p className="ns-p">
          Nous prenons des mesures raisonnables, mais aucun système ne garantit
          une sécurité absolue.
        </p>

        <h2 className="ns-h2">9. Modifications</h2>
        <p className="ns-p">
          Cette politique peut être mise à jour à mesure que la plateforme évolue. La date de mise à jour
          sera modifiée en conséquence.
        </p>

        <h2 className="ns-h2">10. Contact</h2>
        <p className="ns-p">
          Pour toute question relative à la confidentialité, contactez <a href="mailto:support@nextscenes.org">support@nextscenes.org</a>.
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
