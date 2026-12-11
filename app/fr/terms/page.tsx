import { buildMetadata } from "@/app/seo";
// app/fr/terms/page.tsx
// Build: 2026-12-public-terms-fr-v2

export const metadata = buildMetadata({
  title: "Conditions d’utilisation | NextScenes",
  description: "Conditions d’utilisation de la plateforme NextScenes.",
  path: "/fr/terms",
  locale: "fr",
  languages: { en: "/terms", fr: "/fr/terms" },
});

export default function TermsFrPage() {
  return (
    <main className="ns-page">
      <h1 className="ns-h1">Conditions d’Utilisation</h1>

      <p className="ns-subtitle">Plateforme NextScenes</p>

      <section className="ns-section ns-paper" style={{ marginTop: 18 }}>
        <p className="ns-p">
          <strong>Dernière mise à jour :</strong> 9 décembre 2026
        </p>

        <h2 className="ns-h2">1. Introduction</h2>
        <p className="ns-p">
          NextScenes est une plateforme de lecture, d’écriture créative et de création collaborative. En accédant à la plateforme ou en l’utilisant, vous acceptez ces Conditions d’utilisation. Les fonctionnalités peuvent évoluer, être améliorées ou être retirées à mesure que la plateforme se développe.
        </p>

        <h2 className="ns-h2">2. Accès à la plateforme</h2>
        <p className="ns-p">
          Le site public est ouvert aux lecteurs et aux visiteurs. Certaines fonctionnalités de l’application nécessitent une inscription ou les autorisations appropriées. L’accès peut être restreint, suspendu ou modifié conformément aux présentes conditions. Nous pouvons adapter la structure, les modes d’écriture et les autorisations à mesure que la plateforme évolue.
        </p>

        <h2 className="ns-h2">3. Responsabilités de l’utilisateur</h2>
        <p className="ns-p">
          Vous vous engagez à fournir des informations exactes, respecter les
          règles de la communauté, et ne pas contourner les permissions liées aux
          rôles. Vous êtes responsable du contenu que vous publiez.
        </p>

        <h2 className="ns-h2">4. Propriété intellectuelle</h2>
        <p className="ns-p">
          Les auteurs conservent la propriété de leurs œuvres. En publiant du
          contenu, vous accordez à la plateforme une licence limitée permettant
          d’afficher le contenu, de conserver les décisions de canon et
          d’archiver les propositions et décisions de gouvernance. NextScenes ne
          revendique pas la propriété de vos créations.
        </p>

        <h2 className="ns-h2">5. Gouvernance</h2>
        <p className="ns-p">
          NextScenes utilise des modes d’écriture structurés (Solo, Collaboratif,
          Groupe Ouvert, Groupe Fermé). Chaque mode a des règles d’autorité
          définies. Les décisions de canon acceptées sont conservées.
        </p>

        <h2 className="ns-h2">6. Comportements interdits</h2>
        <p className="ns-p">
          Il est interdit de harceler, usurper une identité, accéder sans
          autorisation, exploiter des failles, ou perturber la stabilité du
          système. L’accès peut être suspendu en cas de violation.
        </p>

        <h2 className="ns-h2">7. Disponibilité</h2>
        <p className="ns-p">
          La plateforme est fournie « telle quelle ». Nous ne garantissons
          pas une disponibilité continue, une absence totale d’erreurs, ni une
          conservation permanente des données.
        </p>

        <h2 className="ns-h2">8. Résiliation</h2>
        <p className="ns-p">
          Nous pouvons suspendre ou supprimer l’accès en cas de violation des
          présentes conditions ou si la sécurité est menacée.
        </p>

        <h2 className="ns-h2">9. Modifications</h2>
        <p className="ns-p">
          Ces conditions peuvent être mises à jour à mesure que la plateforme évolue. Continuer à utiliser la
          plateforme signifie accepter les mises à jour.
        </p>

        <h2 className="ns-h2">10. Contact</h2>
        <p className="ns-p">
          Pour toute question relative aux présentes conditions, contactez <a href="mailto:support@nextscenes.org">support@nextscenes.org</a>.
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
