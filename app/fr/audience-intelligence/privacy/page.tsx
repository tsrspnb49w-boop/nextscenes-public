import Link from "next/link";
import { buildMetadata } from "@/app/seo";

export const metadata = buildMetadata({
  title: "Notice de confidentialité du service Audience Intelligence | NextScenes",
  description: "NextScenes Audience Intelligence est un service privé de rapports administratifs destiné à analyser l’activité du public, la visibilité dans les moteurs de recherche, les performances des contenus et l’engagement. Il est exploité par NextScenes pour son administrateur autorisé et n’est pas proposé comme application publique de rapports.",
  path: "/fr/audience-intelligence/privacy",
  locale: "fr",
  noIndex: true,
  languages: { en: "/audience-intelligence/privacy", fr: "/fr/audience-intelligence/privacy" },
});

const sections = [
  [
    "Données Google et autorisations",
    "Avec l’autorisation de l’administrateur, le service consulte des rapports agrégés provenant des propriétés Google Analytics et Google Search Console de NextScenes. Ces rapports peuvent comprendre les nombres d’utilisateurs et de sessions, les pays approximatifs, les canaux d’acquisition, les noms d’hôte, les chemins de pages, les nombres d’événements, les requêtes de recherche, les clics, les impressions et les positions dans les résultats. Il utilise l’adresse du compte Google de l’administrateur pour lui transmettre les rapports et des autorisations permettant les requêtes API et la programmation des rapports. Le script ne demande pas l’accès à la boîte de réception de l’administrateur et ne récupère ni mots de passe, ni profils de lecteurs, ni manuscrits privés."
  ],
  [
    "Finalités et limites",
    "Les rapports servent à la mesure interne de l’audience, à l’accessibilité, à la visibilité littéraire et à la planification des contenus. Ils ne sont pas destinés à la vente, à la publicité personnalisée, au profilage individuel ni à l’identification des visiteurs. Ce service ne modifie pas les paramètres existants de consentement aux statistiques de visite."
  ],
  [
    "Traitement, stockage et partage",
    "Google Apps Script récupère les rapports via OAuth et les transmet à la boîte de messagerie Google de l’administrateur autorisé. Une sélection de statistiques agrégées est également transmise au serveur NextScenes par une connexion authentifiée et chiffrée, pour consultation dans la console d’administration. Cette sélection exclut les rapports bruts, les requêtes de recherche, les chemins de pages non autorisés, les identifiants individuels et les jetons Google. Les bases de test et de production sont séparées. Celui-ci peut les consulter et, avec autorisation, les faire analyser à l’aide de ChatGPT via un compte Gmail connecté. L’analyse externe doit se limiter aux informations nécessaires et respecter les exigences applicables à l’utilisation des données Google. Les requêtes de recherche et les chemins de pages peuvent parfois contenir des informations identifiantes ; celles-ci ne doivent pas être divulguées inutilement ni servir à identifier un visiteur."
  ],
  [
    "Conservation et suppression",
    "Les rapports sont conservés dans la boîte de messagerie de l’administrateur à des fins d’analyse et de comparaison historique. Aucun délai fixe de suppression automatique des courriels n’a encore été mis en place. Dans NextScenes, chaque environnement conserve uniquement le dernier rapport agrégé, remplacé lors de la réception d’un rapport plus récent. Il devient inaccessible 21 jours après la fin de la semaine concernée et fait l’objet d’une suppression automatique par la base de données. L’administrateur peut supprimer les rapports de sa messagerie et gérer ou supprimer les copies conservées dans d’autres services autorisés à l’aide de leurs propres mécanismes. Les paramètres et politiques de conservation de Google s’appliquent aux données détenues par Google."
  ],
  [
    "Sécurité et révocation",
    "Le script utilise OAuth de Google pour accéder aux données Google. La transmission à NextScenes utilise un secret distinct, conservé dans les paramètres protégés du script et du serveur, sans être inclus dans les rapports. La console est réservée aux administrateurs authentifiés. La transmission peut être désactivée côté serveur et le secret révoqué. L’accès est destiné à l’administrateur autorisé. Celui-ci peut arrêter les rapports programmés en supprimant le déclencheur Apps Script et révoquer l’accès dans les paramètres de sécurité de son compte Google. La révocation interrompt les futures récupérations autorisées sans effacer automatiquement les rapports déjà générés."
  ],
  [
    "Exigences relatives aux données Google",
    "NextScenes s’engage à traiter les informations reçues via les API Google conformément à la politique relative aux données utilisateur des services API Google, notamment aux exigences applicables en matière d’utilisation limitée. Tout usage ou transfert supplémentaire doit être évalué et autorisé avant sa mise en œuvre."
  ],
  [
    "Contact",
    "Pour toute question ou demande concernant ce service, contactez support@nextscenes.org."
  ]
];

export default function AudienceIntelligencePrivacy() {
  return (
    <div className="ns-page">
      <h1 className="ns-h1">Notice de confidentialité du service Audience Intelligence</h1>
      <section className="ns-section ns-paper" style={{ marginTop: 18 }}>
        <p className="ns-p">NextScenes Audience Intelligence est un service privé de rapports administratifs destiné à analyser l’activité du public, la visibilité dans les moteurs de recherche, les performances des contenus et l’engagement. Il est exploité par NextScenes pour son administrateur autorisé et n’est pas proposé comme application publique de rapports.</p>
        {sections.map(([heading, copy]) => (
          <section key={heading}>
            <h2 className="ns-h2">{heading}</h2>
            <p className="ns-p">{copy}</p>
          </section>
        ))}
        <p className="ns-p"><a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener noreferrer" target="_blank">Politique Google relative aux données utilisateur des API</a></p>
        <p className="ns-p"><Link href="/fr/privacy">Politique de confidentialité générale de NextScenes</Link></p>
        <p className="ns-p"><Link href="/audience-intelligence/privacy" lang="en">English version</Link></p>
      </section>
    </div>
  );
}
