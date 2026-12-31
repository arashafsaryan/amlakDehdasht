import Image from "next/image";
import Icon from "@/components/ui/Icon";
import SearchBar from "./SearchBar";
import styles from "./Hero.module.css";

const TRUST = [
  { icon: "headset", text: "مشاوره تخصصی" },
  { icon: "shield", text: "امنیت کامل معاملات" },
  { icon: "clock", text: "پشتیبانی ۲۴ ساعته" },
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.bubbleA} />
        <span className={styles.bubbleB} />
        <span className={styles.bubbleC} />
        <span className={styles.bubbleD} />
        <span className={styles.glowA} />
        <span className={styles.glowB} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.visual}>
          <Image
            src="/images/hero.jpg"
            alt="خانه مدرن شیشه‌ای با نورپردازی گرم در دهدشت"
            fill
            priority
            quality={88}
            sizes="(max-width: 1024px) 94vw, 600px"
            className={styles.villa}
          />
          <div className={styles.badge}>
            <span className={styles.badgeIcon} aria-hidden="true">
              <Icon name="heart" />
            </span>
            <span>
              تجربه‌ای متفاوت
              <br />
              در جستجوی ملک
            </span>
          </div>
        </div>

        <div className={styles.copy}>
          <h1 id="hero-title" className={styles.title}>
            خانه <span>رویایی خود</span> را پیدا کنید...
          </h1>

          <p className={styles.subtitle}>با املاک دهدشت، قدم به دنیای بهتر نزدیک‌تر شوید</p>

          <ul className={styles.pills}>
            {TRUST.map((item) => (
              <li key={item.text}>
                <Icon name={item.icon} />
                {item.text}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.art} aria-hidden="true">
          <svg viewBox="0 0 350 300">
            <use href="#cute-house-scene" />
          </svg>
        </div>
      </div>

      <div className={`container ${styles.searchWrap}`}>
        <SearchBar />
      </div>
    </section>
  );
}
