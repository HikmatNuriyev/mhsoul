"use client";

import { store } from "@/data/store";
import { useLang } from "./LangProvider";
import styles from "./Footer.module.scss";

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.top}`}>
        <div className={styles.brand}>
          <span className={styles.logo}>MH Soul</span>
          <p>{f.tagline}</p>
        </div>

        <div className={styles.col}>
          <h3>{f.visit}</h3>
          <p>{t.visit.address}</p>
          <p>{t.visit.hours}</p>
          <a href={store.mapUrl} target="_blank" rel="noopener noreferrer">
            {t.visit.map}
          </a>
        </div>

        <div className={styles.col}>
          <h3>{f.contact}</h3>
          <a href={`tel:${store.tel}`}>{store.phone}</a>
          <a href={store.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>

        <div className={styles.col}>
          <h3>{f.services}</h3>
          {t.services.map((s) => (
            <p key={s.title}>{s.title}</p>
          ))}
        </div>
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} MH Soul</span>
        <span>{t.visit.parking}</span>
      </div>
    </footer>
  );
}
