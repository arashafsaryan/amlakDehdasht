"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { SITE } from "@/lib/data";
import styles from "./FloatingActions.module.css";

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y > 520);
      // Keep the hero clean: the WhatsApp button fades in after the hero section.
      setInHero(y < 380);
    };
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
        className={`${styles.whatsapp} ${inHero ? "" : styles.whatsappVisible}`}
        aria-label="گفتگو در واتساپ"
        tabIndex={inHero ? -1 : 0}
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
