"use client";

import { useState } from "react";
import styles from "./Faq.module.css";

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.q} className={`glassPanel ${styles.item}`}>
            <button
              type="button"
              id={`faq-btn-${index}`}
              className={styles.question}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${index}`}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span>{item.q}</span>
              <span className={`${styles.plus} ${isOpen ? styles.plusOpen : ""}`} aria-hidden="true">
                +
              </span>
            </button>
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-btn-${index}`}
              className={`${styles.answer} ${isOpen ? styles.answerOpen : ""}`}
            >
              <div className={styles.answerInner}>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
