"use client";

import { categories } from "@/data/catalog";
import { store } from "@/data/store";
import { useLang } from "./LangProvider";
import styles from "./Catalog.module.scss";

export default function Catalog() {
  const { lang, t } = useLang();

  return (
    <section id="kolleksiya" className={`wrap ${styles.section}`}>
      <h2 className={styles.title}>{t.catalog.title}</h2>
      <div className={styles.grid}>
        {categories.map((c) => (
          <a key={c.id} href={store.direct} target="_blank" rel="noopener noreferrer" className={styles.card}>
            <img src={c.image} alt={c.name[lang]} loading="lazy" />
            <div className={styles.caption}>
              <h3>{c.name[lang]}</h3>
              <span>{t.catalog.ask}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
