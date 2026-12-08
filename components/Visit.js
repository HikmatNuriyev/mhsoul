"use client";

import { store } from "@/data/store";
import { useLang } from "./LangProvider";
import styles from "./Visit.module.scss";

export default function Visit() {
  const { t } = useLang();
  const v = t.visit;

  return (
    <section id="unvan" className={`wrap ${styles.section}`}>
      <h2 className={styles.title}>{v.title}</h2>
      <div className={styles.grid}>
        <div className={styles.info}>
          <p className={styles.address}>{v.address}</p>
          <p>{v.hours}</p>
          <p>{v.parking}</p>
          <a href={`tel:${store.tel}`} className={styles.phone}>
            {store.phone}
          </a>
        </div>
        <div className={styles.actions}>
          <a href={store.mapUrl} target="_blank" rel="noopener noreferrer" className={styles.primary}>
            {v.map}
          </a>
          <a href={`tel:${store.tel}`} className={styles.secondary}>
            {v.call}
          </a>
        </div>
      </div>
    </section>
  );
}
