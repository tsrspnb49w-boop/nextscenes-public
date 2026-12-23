"use client";

import { useState, type ReactNode } from "react";
import styles from "./LiteraryTrailer.module.css";

const shareCopy = {
  en: {
    share: "Share trailer",
    close: "Close sharing options",
    heading: "Share this literary trailer",
    title: "Ugo and Her Friend, Adja: The Saturday Cup",
    message: "Watch the literary trailer on NextScenes: Ugo and Her Friend, Adja — The Saturday Cup.",
    path: "/books/ugo-and-her-friend-adja#literary-cinema",
    email: "Email",
    copy: "Copy link",
    copied: "Link copied.",
    manual: "Copy this link manually:",
  },
  fr: {
    share: "Partager la bande-annonce",
    close: "Fermer les options de partage",
    heading: "Partager cette bande-annonce littéraire",
    title: "Ugo et son amie Adja : La Coupe du samedi",
    message: "Découvrez la bande-annonce littéraire sur NextScenes : Ugo et son amie Adja — La Coupe du samedi.",
    path: "/fr/books/ugo-and-her-friend-adja#literary-cinema",
    email: "E-mail",
    copy: "Copier le lien",
    copied: "Lien copié.",
    manual: "Copiez ce lien manuellement :",
  },
} as const;

export default function LiteraryTrailerShare({ locale, children }: { locale: "en" | "fr"; children: ReactNode }) {
  const copy = shareCopy[locale];
  const [shareUrl, setShareUrl] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");

  function toggleShare() {
    setCopyStatus("idle");
    // Use the current public host, keeping staging links on staging and production on production.
    setShareUrl(shareUrl ? "" : new URL(copy.path, window.location.origin).href);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("manual");
    }
  }

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedMessage = encodeURIComponent(copy.message + "\n" + shareUrl);

  return (
    <>
      <div className={styles.cinemaActions}>
        {children}
        <button type="button" className={styles.shareButton} aria-expanded={Boolean(shareUrl)} aria-controls="literary-trailer-share-options" onClick={toggleShare}>
          <span aria-hidden="true">↗</span> {shareUrl ? copy.close : copy.share}
        </button>
      </div>
      <div id="literary-trailer-share-options" hidden={!shareUrl}>
        {shareUrl && (
          <div className={styles.sharePanel} role="group" aria-label={copy.heading}>
            <p className={styles.shareHeading}>{copy.heading}</p>
            <div className={styles.shareChoices}>
              <a href={"https://wa.me/?text=" + encodedMessage} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={"https://www.facebook.com/sharer/sharer.php?u=" + encodedUrl} target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href={"https://www.linkedin.com/sharing/share-offsite/?url=" + encodedUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={"mailto:?subject=" + encodeURIComponent(copy.title + " | NextScenes") + "&body=" + encodedMessage}>{copy.email}</a>
              <button type="button" onClick={copyLink}>{copy.copy}</button>
            </div>
            <p className={styles.shareStatus} role="status">{copyStatus === "copied" ? copy.copied : copyStatus === "manual" ? copy.manual : ""}</p>
            {copyStatus === "manual" && <input type="url" className={styles.shareInput} aria-label={copy.manual} value={shareUrl} readOnly onFocus={event => event.currentTarget.select()} />}
          </div>
        )}
      </div>
    </>
  );
}
