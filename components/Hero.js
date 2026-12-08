"use client";

import { useEffect, useState } from "react";
import { store } from "@/data/store";
import { useLang } from "./LangProvider";
import styles from "./Hero.module.scss";

const photos = ["/images/hero-1.jpg", "/images/hero-2.jpg", "/images/hero-3.jpg"];

export default function Hero() {
  const { t } = useLang();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setActive((i) => (i + 1) % photos.length), 4500);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <section className={styles.hero}>
      <div className={styles.photos} aria-hidden="true">
        {photos.map((src, i) => (
          <div
            key={src}
            className={`${styles.photo} ${i === active ? styles.current : ""}`}
            style={{ backgroundImage: `url(${src})`, "--i": i }}
          />
        ))}
      </div>

      <div className={`wrap ${styles.content}`}>
        <span className={styles.badge}>{t.hero.badge}</span>
        <h1 className={styles.title}>{t.hero.title.join(" ")}</h1>
        <div className={styles.row}>
          <p className={styles.lead}>{t.hero.text}</p>
          <div className={styles.actions}>
            <a href="#kolleksiya" className={styles.primary}>
              {t.hero.primary}
            </a>
            <a href={store.direct} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
              {t.hero.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
