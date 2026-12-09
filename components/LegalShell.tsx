"use client";
import { useEffect, useState } from "react";
import BookingBar from "./BookingBar";

/**
 * Wrapper for the legal pages. German is the default (legal texts for a German business must be in German);
 * an English translation is shown if the visitor chose English on the site. Both versions are passed in
 * already rendered, so the text itself stays plain server-rendered HTML.
 */
export default function LegalShell({ de, en }: { de: React.ReactNode; en: React.ReactNode }) {
  const [lang, setLang] = useState<"de" | "en">("de");
  useEffect(() => {
    try {
      if (localStorage.getItem("grooms-lang") === "en") setLang("en");
    } catch {}
    const on = () => {
      try {
        setLang(localStorage.getItem("grooms-lang") === "en" ? "en" : "de");
      } catch {}
    };
    window.addEventListener("grooms-lang", on);
    return () => window.removeEventListener("grooms-lang", on);
  }, []);

  return (
    <main className="bk-page legal" lang={lang}>
      <BookingBar />
      <div className="legal-switch" role="group" aria-label="Language">
        <button type="button" className={lang === "de" ? "on" : ""} aria-pressed={lang === "de"} onClick={() => { setLang("de"); try { localStorage.setItem("grooms-lang", "de"); window.dispatchEvent(new Event("grooms-lang")); } catch {} }}>Deutsch</button>
        <button type="button" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => { setLang("en"); try { localStorage.setItem("grooms-lang", "en"); window.dispatchEvent(new Event("grooms-lang")); } catch {} }}>English</button>
      </div>
      <article className="legal-body">{lang === "en" ? en : de}</article>
      <p className="bk-muted"><a href="/" className="bk-link">← GROOMS</a></p>
    </main>
  );
}
