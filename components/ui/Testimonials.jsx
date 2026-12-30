"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";
import { testimonials } from "@/lib/data";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => clearInterval(timer);
  }, [total]);

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);
  const current = testimonials[index];

  return (
    <div className="container">
      <SectionHeading
        eyebrow="نظرات مشتریان"
        icon="heart"
        title="اعتماد بیش از ۱۲۰۰ مشتری، بزرگ‌ترین سرمایه ما"
        text="تجربه واقعی کسانی که خرید، فروش یا اجاره ملک خود را به املاک دهدشت سپرده‌اند."
      />

      <div className={styles.shell}>
        <div className={`glassPanel ${styles.card}`} aria-live="polite">
          <span className={styles.quote} aria-hidden="true">
            ”
          </span>
          <p className={styles.text} key={index}>
            {current.text}
          </p>
          <div className={styles.person}>
            <span className={styles.avatar} aria-hidden="true">
              {current.initials}
            </span>
            <div>
              <strong>{current.name}</strong>
              <small>{current.role}</small>
            </div>
          </div>
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={goPrev} aria-label="نظر قبلی">
            <Icon name="chevron-right" />
          </button>

          <div className={styles.dots}>
            {testimonials.map((item, i) => (
              <button
                key={item.name}
                type="button"
                className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`نمایش نظر ${item.name}`}
                aria-current={i === index ? "true" : undefined}
              />
            ))}
          </div>

          <button type="button" className={styles.arrow} onClick={goNext} aria-label="نظر بعدی">
            <Icon name="chevron-left" />
          </button>
        </div>
      </div>
    </div>
  );
}
