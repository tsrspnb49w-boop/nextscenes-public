"use client";

import { useState } from "react";

const trailers = {
  en: {
    heading: "Literary Cinema",
    watch: "Watch Trailer",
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
    <section aria-labelledby="literary-trailer-title" style={{ margin: "20px 0", padding: "16px", border: "1px solid #dbe5de", borderRadius: 8, background: "#f7faf8" }}>
      <h3 id="literary-trailer-title" className="ns-h3" style={{ marginTop: 0 }}>{copy.heading}</h3>
      <button type="button" className="ns-btn ns-btn-secondary" aria-expanded={open} aria-controls="literary-trailer-player" onClick={() => { setFailed(false); setOpen(value => !value); }}>
        {open ? copy.close : <>▶ {copy.watch}</>}
      </button>
      <p className="ns-p" style={{ fontSize: 13, margin: "8px 0 0" }}>{copy.disclosure}</p>
      <div id="literary-trailer-player">
        {open && (
          <div style={{ marginTop: 14 }}>
            <video aria-label={copy.label} controls playsInline autoPlay preload="none" onError={() => setFailed(true)} style={{ display: "block", width: "100%", maxWidth: 480, aspectRatio: "1 / 1", borderRadius: 8, background: "#142e25" }}>
              <source src={copy.src} type="video/mp4" />
              <track kind="captions" src={copy.track} srcLang={locale} label={copy.captions} />
            </video>
            {failed && <p role="alert" className="ns-p">{copy.error}</p>}
            <p className="ns-p" style={{ marginBottom: 0 }}><a href="#discover-adja-book" className="ns-btn ns-btn-primary">{copy.discover}</a></p>
          </div>
        )}
      </div>
    </section>
  );
}
