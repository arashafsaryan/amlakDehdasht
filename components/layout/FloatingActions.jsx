"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { SITE } from "@/lib/data";
import styles from "./FloatingActions.module.css";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsapp}
        aria-label="گفتگو در واتساپ"
      >
        <Icon name="whatsapp" />
      </a>

      <button
        type="button"
        className={`${styles.backTop} ${visible ? styles.backTopVisible : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="بازگشت به بالای صفحه"
        tabIndex={visible ? 0 : -1}
      >
        <Icon name="arrow-up" />
      </button>
    </>
  );
}
