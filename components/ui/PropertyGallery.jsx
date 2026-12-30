"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import FavoriteButton from "@/components/ui/FavoriteButton";
import { faNumber } from "@/lib/format";
import styles from "./PropertyGallery.module.css";

export default function PropertyGallery({ images, alt, dealType, dealLabel, slug }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const count = images.length;

  const go = useCallback(
    (next) => setIndex((next + count) % count),
    [count]
  );
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  // Lightbox: lock scroll, ESC closes, arrow keys move.
  useEffect(() => {
    if (!lightbox) return undefined;
    document.body.classList.add("modal-open");
    const onKey = (event) => {
      if (event.key === "Escape") setLightbox(false);
      else if (event.key === "ArrowLeft") next();
      else if (event.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, next, prev]);

  return (
    <div className={styles.gallery}>
      <div className={styles.main}>
        {images.map((src, i) => (
          <div
            key={src}
            className={`${styles.slide} ${i === index ? styles.slideActive : ""}`}
            aria-hidden={i !== index}
          >
            <Image
              src={src}
              alt={i === 0 ? alt : `${alt} — تصویر ${faNumber(i + 1)}`}
              fill
              priority={i === 0}
              quality={76}
              sizes="(max-width: 1024px) 100vw, 62vw"
              className={styles.img}
            />
          </div>
        ))}

        <span className={`${styles.badge} ${styles[dealType] || ""}`}>{dealLabel}</span>

        <div className={styles.topActions}>
          <button
            type="button"
            className={styles.expandBtn}
            onClick={() => setLightbox(true)}
            aria-label="نمایش تمام‌صفحه تصاویر"
          >
            <Icon name="expand" />
          </button>
          <div className={styles.favSlot}>
            <FavoriteButton slug={slug} />
          </div>
        </div>

        <span className={styles.countChip}>
          <Icon name="layers" />
          {faNumber(count)} تصویر
        </span>

        {count > 1 ? (
          <div className={styles.bottomBar}>
            <button type="button" className={styles.navBtn} onClick={prev} aria-label="تصویر قبلی">
              <Icon name="chevron-right" />
            </button>
            <span className={styles.counter}>
              <strong>{faNumber(index + 1)}</strong> / {faNumber(count)}
            </span>
            <button type="button" className={styles.navBtn} onClick={next} aria-label="تصویر بعدی">
              <Icon name="chevron-left" />
            </button>
          </div>
        ) : null}
      </div>

      {count > 1 ? (
        <div className={styles.thumbs} role="tablist" aria-label="تصاویر ملک">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`نمایش تصویر ${faNumber(i + 1)}`}
              className={`${styles.thumb} ${i === index ? styles.thumbActive : ""}`}
              onClick={() => go(i)}
            >
              <Image src={src} alt="" fill sizes="130px" quality={50} className={styles.thumbImg} />
            </button>
          ))}
        </div>
      ) : null}

      {lightbox ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="گالری تصاویر ملک"
          onClick={() => setLightbox(false)}
        >
          <button type="button" className={styles.closeBtn} aria-label="بستن گالری">
            <Icon name="x" />
          </button>
          <button
            type="button"
            className={`${styles.lightNav} ${styles.lightPrev}`}
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
            aria-label="تصویر قبلی"
          >
            <Icon name="chevron-right" />
          </button>

          <div className={styles.lightStage} onClick={(event) => event.stopPropagation()}>
            <Image
              src={images[index]}
              alt={`${alt} — تصویر ${faNumber(index + 1)}`}
              fill
              sizes="96vw"
              quality={82}
              className={styles.lightImg}
            />
          </div>

          <button
            type="button"
            className={`${styles.lightNav} ${styles.lightNext}`}
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label="تصویر بعدی"
          >
            <Icon name="chevron-left" />
          </button>

          <div className={styles.lightBar}>
            <div className={styles.lightThumbs}>
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={`${styles.lightThumb} ${i === index ? styles.lightThumbActive : ""}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    go(i);
                  }}
                  aria-label={`نمایش تصویر ${faNumber(i + 1)}`}
                >
                  <Image src={src} alt="" fill sizes="64px" quality={40} />
                </button>
              ))}
            </div>
            <span className={styles.lightCounter}>
              {faNumber(index + 1)} از {faNumber(count)}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
