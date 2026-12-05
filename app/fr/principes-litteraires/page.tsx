import { buildMetadata } from "@/app/seo";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Principes littéraires | NextScenes",
  description: "Liberté de création, responsabilité littéraire et respect dans l’expression sur NextScenes.",
  path: "/fr/principes-litteraires",
  locale: "fr",
  languages: { en: "/literary-principles", fr: "/fr/principes-litteraires" },
});

export default function PrincipesLitterairesPage() {
  return (
    <main className="ns-page ns-compact">
      <h1 className="ns-h1">Principes littéraires</h1>
      <p className="ns-subtitle">Votre imagination vous appartient. Le choix de vos mots relève de votre responsabilité.</p>
      <section className="ns-section ns-paper" style={{ marginTop: 18 }}>
        <h2 className="ns-h2">Liberté de création et responsabilité</h2>
        <p className="ns-p">NextScenes encourage une expression littéraire responsable, respectueuse et porteuse de sens, sans compromettre la liberté de création. La littérature peut aborder des sujets difficiles, l’injustice, les conflits et les faiblesses humaines avec honnêteté et dignité.</p>
        <h2 className="ns-h2">Respect de l’écrit</h2>
        <p className="ns-p">Nous invitons les auteurs à réfléchir à la possibilité d’exprimer la même idée avec respect, sans en diminuer la portée littéraire. Nous valorisons la critique constructive, la collaboration équitable et l’épanouissement intellectuel des lecteurs et des auteurs.</p>
        <h2 className="ns-h2">Des conseils, sans jugement automatique</h2>
        <p className="ns-p">Dans les scènes et propositions modifiables des projets Roman/Récit, les conseils littéraires se limitent à vérifier certains termes localement dans le navigateur. Ils ne jugent pas le contexte, ne modifient pas votre manuscrit et n’empêchent pas l’enregistrement d’un brouillon. L’absence de terme détecté ne garantit pas l’aptitude à la publication.</p>
        <p className="ns-p">Ces principes expliquent notre démarche littéraire. Les règles de la plateforme et les exigences de publication en vigueur restent applicables.</p>
        <p className="ns-p"><Link href="/fr/faq#literary-guidance">Fonctionnement des conseils littéraires (FAQ)</Link></p>
      </section>
    </main>
  );
}
