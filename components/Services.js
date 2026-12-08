"use client";

import { useLang } from "./LangProvider";
import styles from "./Services.module.scss";

export default function Services() {
  const { t } = useLang();

  return (
    <section className={styles.section}>
      <div className={`wrap ${styles.grid}`}>
        {t.services.map((s) => (
          <div key={s.title} className={styles.item}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
