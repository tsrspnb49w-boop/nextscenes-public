"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import AnalyticsPrivacyV1 from "./AnalyticsPrivacyV1";
import SocialPlatformIcon, { SOCIAL_CHANNELS } from "./SocialPlatformIcon";

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://app.nextscenes.org").replace(/\/+$/, "");


function normalizePath(p: string) {
  if (!p) return "/";
  return p.startsWith("/") ? p : `/${p}`;
}

export default function SiteFooter() {
  const pathname = normalizePath(usePathname() || "/");
  const isFR = pathname === "/fr" || pathname.startsWith("/fr/");
  const base = isFR ? "/fr" : "";

  const writersHref = isFR ? "/fr/auteurs" : "/writers";
  const foundingWritersHref = isFR
    ? "/fr/pilote-auteurs-fondateurs"
    : "/founding-writers-pilot";
  const writerRightsHref = isFR ? "/fr/droits-des-auteurs" : "/writer-rights";
  const contributorPolicyHref = isFR ? "/fr/politique-contributeurs" : "/contributor-policy";
  const illustrationPolicyHref = isFR
    ? "/fr/politique-illustrations-televersements"
    : "/illustration-upload-policy";
  const benefitSharingHref = isFR ? "/fr/publication-partage-benefices" : "/publication-benefit-sharing";
  const plainTermsHref = isFR ? "/fr/conditions-simples" : "/plain-language-terms";
  const aiPrinciplesHref = isFR ? "/fr/principes-ia" : "/ai-principles";

  return (
    <footer className="ns-footer" role="contentinfo">
      <div className="ns-footer-inner">
        <div className="ns-footer-brandblock">
          <Link href={isFR ? "/fr" : "/"} className="ns-footer-brandline" aria-label="NextScenes home">
            <img src="/nextscenes-logo.png" alt="NextScenes" className="ns-footer-logo" />
          </Link>

          <div className="ns-footer-tagline">
            {isFR
              ? "Lire. Écrire. Imaginer. Grandir."
              : "Read. Write. Imagine. Grow."}
          </div>

          <div className="ns-footer-description">
            {isFR
              ? "Histoires en développement, parcours publiés et collaboration réfléchie pour lecteurs, écrivains, écoles et communautés créatives. L’inscription, la lecture et la participation de base sont gratuites."
              : "Stories in development, published journeys, and thoughtful collaboration for readers, writers, schools, and creative communities. Core registration, reading, and participation are free."}
          </div>
        </div>

        <nav
          className="ns-footer-navgroup"
          aria-label={isFR ? "Explorer NextScenes" : "Explore NextScenes"}
        >
          <div className="ns-footer-heading">
            {isFR ? "Explorer" : "Explore"}
          </div>
          <div className="ns-footer-links ns-footer-links-stack">
            <a href={`${APP_URL}/storylines?lang=${isFR ? "fr" : "en"}`} className="ns-footer-link">
              {isFR ? "Histoires" : "Storylines"}
            </a>
            <Link href={isFR ? "/fr/books" : "/books"} className="ns-footer-link">
              {isFR ? "Livres publiés" : "Published books"}
            </Link>
            <Link href={isFR ? "/fr/services-edition" : "/publishing-services"} className="ns-footer-link">
              {isFR ? "Services d’édition" : "Publishing Services"}
            </Link>
            <Link href={writersHref} className="ns-footer-link">
              {isFR ? "Pour les auteurs" : "For Writers"}
            </Link>
            <Link href={foundingWritersHref} className="ns-footer-link">
              {isFR ? "Pilote auteurs fondateurs" : "Founding Writers Pilot"}
            </Link>
            <Link href={isFR ? "/fr#stories-in-motion" : "/#stories-in-motion"} className="ns-footer-link">
              {isFR ? "Livres en création" : "Books in progress"}
            </Link>
            <Link href={`${base}/faq`} className="ns-footer-link">
              FAQ
            </Link>
            <Link href={`${base}/mystery250`} className="ns-footer-link">
              Mystery250
            </Link>
          </div>
        </nav>

        <nav
          className="ns-footer-navgroup"
          aria-label={isFR ? "Plateforme et politique" : "Platform and policy"}
        >
          <div className="ns-footer-heading">
            {isFR ? "Plateforme" : "Platform"}
          </div>
          <div className="ns-footer-links ns-footer-links-stack">
            <Link href={isFR ? "/fr/principes-litteraires" : "/literary-principles"} className="ns-footer-link">
              {isFR ? "Principes littéraires" : "Literary Principles"}
            </Link>
            <Link href={`${base}/terms`} className="ns-footer-link">
              {isFR ? "Conditions d’utilisation" : "Terms of Service"}
            </Link>
            <Link href={`${base}/privacy`} className="ns-footer-link">
              {isFR ? "Politique de confidentialité" : "Privacy Policy"}
            </Link>
            <AnalyticsPrivacyV1 />
            <Link href={writerRightsHref} className="ns-footer-link">
              {isFR ? "Droits des auteurs" : "Writer Rights"}
            </Link>
            <Link href={contributorPolicyHref} className="ns-footer-link">
              {isFR ? "Politique des contributeurs" : "Contributor Policy"}
            </Link>
            <Link href={illustrationPolicyHref} className="ns-footer-link">
              {isFR ? "Illustrations et téléversements" : "Illustration Upload Policy"}
            </Link>
            <Link href={benefitSharingHref} className="ns-footer-link">
              {isFR ? "Publication et partage" : "Benefit Sharing"}
            </Link>
            <Link href={plainTermsHref} className="ns-footer-link">
              {isFR ? "Conditions simples" : "Plain-Language Terms"}
            </Link>
            <Link href={aiPrinciplesHref} className="ns-footer-link">
              {isFR ? "Principes IA" : "AI Principles"}
            </Link>
            <Link href={`${base}/contact`} className="ns-footer-link">
              {isFR ? "Contact" : "Contact"}
            </Link>
          </div>
        </nav>

        <div
          className="ns-footer-navgroup"
          aria-label={
            isFR
              ? "Communauté et réseaux sociaux"
              : "Community and social links"
          }
        >
          <div className="ns-footer-heading">
            {isFR ? "Communauté" : "Community"}
          </div>
          <div className="ns-footer-links ns-footer-links-stack">
            {SOCIAL_CHANNELS.map((channel) => (
              <a key={channel.id} className="ns-footer-link ns-social-link"
                style={{ display: "inline-flex", alignItems: "center", gap: 9 }}
                href={channel.url} target="_blank" rel="noopener noreferrer"
                aria-label={isFR ? "NextScenes sur " + channel.name : "NextScenes on " + channel.name}>
                <SocialPlatformIcon platform={channel.id} className="ns-social-icon" style={{ width: 23, height: 23, flexShrink: 0 }} />
                <span>{channel.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="ns-footer-bottom">
        <div className="ns-footer-bottom-inner">
          <p className="ns-footer-copyright">
            © {new Date().getFullYear()} NextScenes.{" "}
            {isFR ? "Tous droits réservés." : "All rights reserved."}
          </p>

          <p className="ns-footer-legal">
            {isFR ? "Mention légale : " : "Legal notice: "}
            NextScenes {isFR ? "est détenu et exploité par " : "is owned and operated by "}
            <strong>GINCO GROUP SARL</strong>.{" "}
            {isFR ? "Bureau : Bamako, Mali" : "Office: Bamako, Mali"}
          </p>
        </div>
      </div>
    </footer>
  );
}
