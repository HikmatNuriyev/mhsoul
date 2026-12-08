"use client";

import { useEffect, useState } from "react";
import { languages } from "@/data/i18n";
import { store } from "@/data/store";
import { useLang } from "./LangProvider";
import styles from "./Header.module.scss";

export default function Header() {
  const { lang, t, setLang } = useLang();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${solid ? styles.solid : ""}`}>
      <div className={`wrap ${styles.inner}`}>
        <a href="#" className={styles.logo}>
          MH Soul
        </a>
        <nav className={styles.nav}>
          <a href="#kolleksiya" className={styles.hideSm}>
            {t.nav.catalog}
          </a>
          <a href="#endirim" className={styles.hideSm}>
            {t.nav.sale}
          </a>
          <a href="#unvan" className={styles.hideSm}>
            {t.nav.visit}
          </a>
          <div className={styles.lang} role="group" aria-label="Dil / Язык">
            {languages.map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={lang === code ? styles.on : ""}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a href={`tel:${store.tel}`} className={styles.cta}>
            {t.nav.call}
          </a>
        </nav>
      </div>
    </header>
  );
}
