"use client";

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://app.nextscenes.org").replace(/\/+$/, "");

/* ===============================
   Path helpers
   =============================== */

function normalizePath(pathname: string) {
  if (!pathname) return "/";

  let p = pathname.startsWith("/") ? pathname : `/${pathname}`;

  // Remove query/hash if a browser URL ever reaches this helper.
  p = p.split("?")[0].split("#")[0];

  // Remove trailing slash, except for root.
  if (p.length > 1) p = p.replace(/\/+$/, "");

  return p || "/";
}

const ROUTE_PAIRS: Array<[string, string]> = [
  ["/", "/fr"],
  ["/books", "/fr/books"],
  ["/young-readers", "/fr/jeunes-lecteurs"],
  ["/first-reads", "/fr/first-reads"],
  ["/first-reads/explore", "/fr/first-reads/explore"],
  ["/first-reads/books", "/fr/first-reads/books"],
  ["/books/didie", "/fr/books/didie"],
  ["/books/ugo-and-the-butterfly-woman", "/fr/books/ugo-et-la-femme-papillon"],
  ["/books/ugo-and-her-pet-dog", "/fr/books/ugo-et-son-petit-chien"],
  ["/books/ugo-and-her-friend-awa", "/fr/books/ugo-et-son-amie-awa"],
  ["/books/ugo-and-her-friends-two-birthdays", "/fr/books/ugo-et-ses-amis-deux-anniversaires"],
  ["/books/the-trials-of-tarllus", "/fr/books/les-epreuves-de-tarllus"],
  ["/books/reflections-of-the-wayfarer", "/fr/books/reflexions-dun-voyageur"],

  ["/about", "/fr/about"],
  ["/clubs", "/fr/clubs"],
  ["/contact", "/fr/contact"],
  ["/publishing-services", "/fr/services-edition"],
  ["/enter", "/fr/enter"],
  ["/faq", "/fr/faq"],
  ["/how-it-works", "/fr/how-it-works"],
  ["/mystery250", "/fr/mystery250"],
  ["/partners", "/fr/partners"],
  ["/privacy", "/fr/privacy"],
  ["/safety", "/fr/safety"],
  ["/terms", "/fr/terms"],
  ["/ai-principles", "/fr/principes-ia"],
  ["/literary-principles", "/fr/principes-litteraires"],

  ["/writers", "/fr/auteurs"],
  ["/writer-rights", "/fr/droits-des-auteurs"],
  ["/contributor-policy", "/fr/politique-contributeurs"],
  ["/illustration-upload-policy", "/fr/politique-illustrations-televersements"],
  ["/publication-benefit-sharing", "/fr/publication-partage-benefices"],
  ["/plain-language-terms", "/fr/conditions-simples"],

  ["/founding-writers-pilot", "/fr/pilote-auteurs-fondateurs"],
  ["/pilote-auteurs-fondateurs", "/fr/pilote-auteurs-fondateurs"],
];

const EN_TO_FR_PATH: Record<string, string> = Object.fromEntries(ROUTE_PAIRS);
const FR_TO_EN_PATH: Record<string, string> = Object.fromEntries(
  ROUTE_PAIRS.map(([en, fr]) => [fr, en])
);

// Support the older duplicate French pilot route if anyone lands on it.
FR_TO_EN_PATH["/fr/founding-writers-pilot"] = "/founding-writers-pilot";

function stripFrPrefix(pathname: string) {
  const p = normalizePath(pathname);
  if (p === "/fr") return "/";
  return p.startsWith("/fr/") ? p.slice(3) || "/" : p;
}

function addFrPrefix(pathname: string) {
  const p = normalizePath(pathname);
  if (p === "/") return "/fr";
  return p.startsWith("/fr") ? p : `/fr${p}`;
}

function mapKnownPath(pathname: string, map: Record<string, string>) {
  const p = normalizePath(pathname);

  // Exact match first.
  if (map[p]) return map[p];

  // Then preserve nested paths, choosing the longest matching route first.
  const entries = Object.entries(map).sort((a, b) => b[0].length - a[0].length);

  for (const [from, to] of entries) {
    if (from === "/" || from === "/fr") continue;
    if (p.startsWith(`${from}/`)) return `${to}${p.slice(from.length)}`;
  }

  return "";
}

function toEnglishPath(pathname: string) {
  const p = normalizePath(pathname);
  const mapped = mapKnownPath(p, FR_TO_EN_PATH);
  if (mapped) return mapped;
  return stripFrPrefix(p);
}

function toFrenchPath(pathname: string) {
  const p = normalizePath(pathname);
  const mapped = mapKnownPath(p, EN_TO_FR_PATH);
  if (mapped) return mapped;
  return addFrPrefix(p);
}

/* ===============================
   Component
   =============================== */

export default function SiteNav() {
  const pathname = usePathname() || "/";
  const cleanPathname = normalizePath(pathname);

  const isFR = cleanPathname === "/fr" || cleanPathname.startsWith("/fr/");
  const base = isFR ? "/fr" : "";

  const enHref = toEnglishPath(cleanPathname);
  const frHref = toFrenchPath(cleanPathname);

  const PRIMARY = useMemo(
    () => [
      { href: "/", frHref: "", en: "Home", fr: "Accueil" },
      { href: "/help", frHref: "/help", en: "Help", fr: "Aide" },
      { href: "/community", frHref: "/community", en: "Community", fr: "Communauté" },
    ],
    []
  );

  const MORE = useMemo(
    () => [
      { href: "/young-readers", frHref: "/jeunes-lecteurs", en: "Young Readers Collection", fr: "Collection Jeunes Lecteurs" },
      { href: "/books", frHref: "/books", en: "Published books", fr: "Livres publiés" },
      { href: "/reader-view", appRoute: true, en: "Reader View", fr: "Espace de lecture" },
      { href: "/about", frHref: "/about", en: "About", fr: "À propos" },
      { href: "/safety", frHref: "/safety", en: "Safety", fr: "Sécurité" },
      { href: "/mystery250", frHref: "/mystery250", en: "Mystery250", fr: "Mystery250" },
      { href: "/writers", frHref: "/auteurs", en: "For Writers", fr: "Pour les auteurs" },
      { href: "/first-reads", frHref: "/first-reads", en: "First Reads", fr: "Premières lectures" },
      { href: "/publishing-services", frHref: "/services-edition", en: "Publishing Services", fr: "Services d’édition" },
      { href: "/clubs", frHref: "/clubs", en: "Clubs", fr: "Clubs" },
      { href: "/partners", frHref: "/partners", en: "Partners", fr: "Partenaires" },
      { href: "/ai-principles", frHref: "/principes-ia", en: "AI Principles", fr: "Principes IA" },
      { href: "/contact", frHref: "/contact", en: "Contact", fr: "Contact" },
    ],
    []
  );

  function localizedHref(link: { href: string; frHref?: string; appRoute?: boolean }) {
    if (link.href === "/community") return `/community?lang=${isFR ? "fr" : "en"}`;
    if (link.appRoute) return `${APP_URL}${link.href}?lang=${isFR ? "fr" : "en"}`;
    if (!isFR) return link.href;
    return `${base}${link.frHref || link.href}`;
  }

  function isActive(href: string) {
    const h = normalizePath(href);
    return cleanPathname === h || cleanPathname.startsWith(`${h}/`);
  }

  const [moreOpen, setMoreOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const moreWrapRef = useRef<HTMLDivElement>(null);
  const moreScrollRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const langWrapRef = useRef<HTMLDivElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);

  // Fit the list to the actual visible viewport, leaving the outer arrow intact.
  useLayoutEffect(() => {
    if (!moreOpen) return;
    const scroller = moreScrollRef.current;
    const panel = scroller?.parentElement;
    if (!scroller || !panel) return;
    const viewport = window.visualViewport;

    function fitMenu() {
      if (!scroller || !panel) return;
      const bottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const style = window.getComputedStyle(panel);
      const lowerInset = (parseFloat(style.paddingBottom) || 0) + (parseFloat(style.borderBottomWidth) || 0);
      const available = Math.max(0, Math.floor(bottom - scroller.getBoundingClientRect().top - lowerInset - 12));
      scroller.style.maxHeight = `${available}px`;
    }

    fitMenu();
    window.addEventListener("resize", fitMenu);
    window.addEventListener("scroll", fitMenu, { passive: true });
    viewport?.addEventListener("resize", fitMenu);
    viewport?.addEventListener("scroll", fitMenu);
    return () => {
      window.removeEventListener("resize", fitMenu);
      window.removeEventListener("scroll", fitMenu);
      viewport?.removeEventListener("resize", fitMenu);
      viewport?.removeEventListener("scroll", fitMenu);
      scroller.style.maxHeight = "";
      scroller.scrollTop = 0;
    };
  }, [moreOpen]);

  const closeAllMenus = useCallback(() => {
    setMoreOpen(false);
    setLangOpen(false);
  }, []);

  const toggleMore = useCallback(() => {
    setMoreOpen((v) => {
      const next = !v;
      if (next) setLangOpen(false);
      return next;
    });
  }, []);

  const toggleLang = useCallback(() => {
    setLangOpen((v) => {
      const next = !v;
      if (next) setMoreOpen(false);
      return next;
    });
  }, []);

  useEffect(() => {
    closeAllMenus();
  }, [cleanPathname, closeAllMenus]);

  useEffect(() => {
    if (!moreOpen && !langOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      e.preventDefault();

      const wasMoreOpen = moreOpen;
      const wasLangOpen = langOpen;

      closeAllMenus();

      requestAnimationFrame(() => {
        if (wasMoreOpen) moreButtonRef.current?.focus();
        else if (wasLangOpen) langButtonRef.current?.focus();
      });
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moreOpen, langOpen, closeAllMenus]);

  useEffect(() => {
    if (!moreOpen && !langOpen) return;

    function onOutside(e: Event) {
      const target = e.target as Node | null;
      if (!target) return;

      const inMore = !!moreWrapRef.current?.contains(target);
      const inLang = !!langWrapRef.current?.contains(target);

      if (!inMore && !inLang) closeAllMenus();
    }

    window.addEventListener("mousedown", onOutside, true);
    window.addEventListener("touchstart", onOutside, true);

    return () => {
      window.removeEventListener("mousedown", onOutside, true);
      window.removeEventListener("touchstart", onOutside, true);
    };
  }, [moreOpen, langOpen, closeAllMenus]);

  // Public navigation is not an authorization boundary. The application
  // restores and validates its own session after navigation.
  const appCtaText = isFR ? "Ouvrir l’App" : "Open App";
  const appCtaAria = isFR ? "Entrer dans l’application" : "Enter the application";
  const appCtaHref = `${APP_URL}/?lang=${isFR ? "fr" : "en"}`;

  const languageSwitchLabel = isFR ? "🇫🇷 Français" : "🇬🇧 English";
  const languageSwitchAria = isFR ? "Changer de langue" : "Switch language";
  const languageMenuAria = isFR ? "Choisir la langue" : "Choose language";
  const menuOpen = moreOpen || langOpen;

  return (
    <header className={`ns-topbar ${menuOpen ? "is-menu-open" : ""}`}>
      <div className="ns-topbar-inner">
        <Link
          href={isFR ? "/fr" : "/"}
          className="ns-brand"
          aria-label="NextScenes home"
          onClick={closeAllMenus}
        >
          <img src="/nextscenes-logo.png" alt="NextScenes" className="ns-brand-logo" />
        </Link>

        <nav className="ns-links" aria-label={isFR ? "Navigation principale" : "Main navigation"}>
          {PRIMARY.map((l) => {
            const href = localizedHref(l);

            return (
              <Link
                key={href}
                href={href}
                className={`ns-navlink ${isActive(href) ? "is-active" : ""}`}
                aria-current={isActive(href) ? "page" : undefined}
                onClick={closeAllMenus}
              >
                {isFR ? l.fr : l.en}
              </Link>
            );
          })}

          <div className="ns-more" ref={moreWrapRef}>
            <button
              ref={moreButtonRef}
              type="button"
              className={`ns-navlink ns-more-trigger ${moreOpen ? "is-open" : ""}`}
              aria-haspopup="menu"
              aria-expanded={moreOpen}
              aria-controls="ns-more-menu"
              onClick={toggleMore}
            >
              {isFR ? "Plus" : "More"}
            </button>

            {moreOpen && (
              <div
                id="ns-more-menu"
                className="ns-more-menu"
                role="menu"
                aria-label={isFR ? "Plus de liens" : "More links"}
              >
                <div className="ns-more-menu-scroll" ref={moreScrollRef} role="presentation">
                  {MORE.map((l) => {
                    const href = localizedHref(l);
  
                    return (
                      <Link
                        key={href}
                        href={href}
                        className="ns-more-item"
                        role="menuitem"
                        onClick={closeAllMenus}
                      >
                        {isFR ? l.fr : l.en}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="ns-topbar-right">
          <div className="ns-langdrop ns-language-switch" ref={langWrapRef}>
            <button
              ref={langButtonRef}
              type="button"
              className={`ns-lang-trigger ns-language-gateway ${langOpen ? "is-open" : ""}`}
              aria-label={languageSwitchAria}
              aria-haspopup="menu"
              aria-expanded={langOpen}
              aria-controls="ns-language-menu"
              onClick={toggleLang}
            >
              {languageSwitchLabel}
            </button>

            {langOpen && (
              <div
                id="ns-language-menu"
                className="ns-lang-menu ns-language-menu"
                role="menu"
                aria-label={languageMenuAria}
              >
                <Link
                  href={enHref}
                  className={`ns-lang-item ${!isFR ? "is-active" : ""}`}
                  role="menuitem"
                  aria-current={!isFR ? "page" : undefined}
                  onClick={closeAllMenus}
                >
                  <span className="flag" aria-hidden="true">🇬🇧</span>
                  <span className="ns-lang-text">English</span>
                  {!isFR && <span className="ns-lang-check" aria-hidden="true">✓</span>}
                </Link>

                <Link
                  href={frHref}
                  className={`ns-lang-item ${isFR ? "is-active" : ""}`}
                  role="menuitem"
                  aria-current={isFR ? "page" : undefined}
                  onClick={closeAllMenus}
                >
                  <span className="flag" aria-hidden="true">🇫🇷</span>
                  <span className="ns-lang-text">Français</span>
                  {isFR && <span className="ns-lang-check" aria-hidden="true">✓</span>}
                </Link>
              </div>
            )}
          </div>

          <a className="ns-navlink ns-public-join-link" href={`${APP_URL}/register?lang=${isFR ? "fr" : "en"}`} onClick={closeAllMenus}>
            {isFR ? "Créer un compte" : "Create account"}
          </a>
          <a
            href={appCtaHref}
            className="ns-btn ns-btn-ghost"
            aria-label={appCtaAria}
            onClick={closeAllMenus}
          >
            {appCtaText}
          </a>
        </div>
      </div>
    </header>
  );
}
