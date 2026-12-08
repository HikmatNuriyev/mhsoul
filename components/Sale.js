"use client";

import { sale } from "@/data/catalog";
import { store } from "@/data/store";
import { useLang } from "./LangProvider";
import styles from "./Sale.module.scss";

export default function Sale() {
  const { lang, t } = useLang();

  return (
    <section id="endirim" className={styles.section}>
      <div className="wrap">
        <div className={styles.head}>
          <h2 className={styles.title}>{t.sale.title}</h2>
          <span className={styles.badge}>−50%</span>
        </div>
        <div className={styles.grid}>
          {sale.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.media}>
                <img src={item.image} alt={item.name[lang]} loading="lazy" />
              </div>
              <h3 className={styles.name}>{item.name[lang]}</h3>
              <p className={styles.price}>
                <s>
                  {item.oldPrice} {t.sale.currency}
                </s>
                <strong>
                  {item.price} {t.sale.currency}
                </strong>
              </p>
              {item.sizes && (
                <p className={styles.sizes}>
                  {t.sale.sizes}: {item.sizes}
                </p>
              )}
              <a href={store.direct} target="_blank" rel="noopener noreferrer" className={styles.ask}>
                {t.sale.ask}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
