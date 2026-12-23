"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./LiteraryTrailer.module.css";
import LiteraryTrailerShare from "./LiteraryTrailerShare";

const trailers = {
  en: {
    heading: "Literary Cinema",
    watch: "Watch Trailer",
    invitation: "Step into the story.",
    poster: "/literary-cinema/ugo-adja-en.jpg",
    close: "Close trailer",
    discover: "Discover the book",
    label: "Ugo and Her Friend, Adja — literary trailer",
    disclosure: "AI-assisted animation and voices · 15 seconds",
    error: "The trailer could not be played. Close it and try again.",
    captions: "English",
    src: "/literary-cinema/ugo-adja-en.mp4",
    track: "/literary-cinema/ugo-adja-en.vtt",
  },
  fr: {
    heading: "Cinéma littéraire",
    watch: "Voir la bande-annonce",
    invitation: "Entrez dans l’histoire.",
    poster: "/literary-cinema/ugo-adja-fr.jpg",
    close: "Fermer la bande-annonce",
    discover: "Découvrir le livre",
    label: "Ugo et son amie Adja — bande-annonce littéraire",
    disclosure: "Animation et voix assistées par IA · 15 secondes",
    error: "La vidéo n’a pas pu être lue. Fermez-la, puis réessayez.",
    captions: "Français",
    src: "/literary-cinema/ugo-adja-fr.mp4",
    track: "/literary-cinema/ugo-adja-fr.vtt",
  },
} as const;

export default function LiteraryTrailer({ locale }: { locale: "en" | "fr" }) {
  const copy = trailers[locale];
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <section id="literary-cinema" aria-labelledby="literary-trailer-title" className={styles.cinema}>
      <div className={styles.feature}>
        <button type="button" className={styles.poster} aria-label={open ? copy.close : copy.watch} aria-expanded={open} aria-controls="literary-trailer-player" onClick={() => { setFailed(false); setOpen(value => !value); }}>
          <Image src={copy.poster} alt="" width={480} height={480} unoptimized />
          <span className={styles.play} aria-hidden="true">{open ? "×" : "▶"}</span>
        </button>
        <div className={styles.copy}>
          <h2 id="literary-trailer-title" className={styles.heading}>{copy.heading}</h2>
          <p className={styles.invitation}>{copy.invitation}</p>
          <LiteraryTrailerShare locale={locale}>
          <button type="button" className={styles.watch} aria-expanded={open} aria-controls="literary-trailer-player" onClick={() => { setFailed(false); setOpen(value => !value); }}>
            {open ? copy.close : <>▶ {copy.watch}</>}
          </button>
          </LiteraryTrailerShare>
          <p className={styles.disclosure}>{copy.disclosure}</p>
        </div>
      </div>
      <div id="literary-trailer-player">
        {open && (
          <div className={styles.player}>
            <video aria-label={copy.label} controls playsInline autoPlay preload="none" onError={() => setFailed(true)} className={styles.video}>
              <source src={copy.src} type="video/mp4" />
              <track kind="captions" src={copy.track} srcLang={locale} label={copy.captions} />
            </video>
            {failed && <p role="alert" className={styles.error}>{copy.error}</p>}
            <p className={styles.return}><a href="#discover-adja-book" className="ns-btn ns-btn-primary">{copy.discover}</a></p>
          </div>
        )}
      </div>
    </section>
  );
}
