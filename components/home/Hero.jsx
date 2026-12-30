import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { SITE } from "@/lib/data";
import SearchBar from "./SearchBar";
import styles from "./Hero.module.css";

const AVATARS = [
  { letter: "م", tone: styles.toneA },
  { letter: "ر", tone: styles.toneB },
  { letter: "ز", tone: styles.toneC },
  { letter: "ع", tone: styles.toneD },
];

const TRUST = [
  { icon: "shield", text: "قرارداد مطمئن و بررسی سند" },
  { icon: "clock", text: "پاسخگویی سریع" },
  { icon: "award", text: "۱۲ سال تجربه در دهدشت" },
];

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.stage}>
        <div className={styles.backdrop} aria-hidden="true">
          <span className={styles.glowA} />
          <span className={styles.glowB} />
          <span className={styles.dots} />
        </div>

        <div className={`container ${styles.inner}`}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowIcon}>
                <Icon name="sparkles" />
              </span>
              مشاور املاک تخصصی در کهگیلویه و بویراحمد
            </span>

            <h1 id="hero-title" className={styles.title}>
              خانه رویایی‌تان را در <span>دهدشت</span> پیدا کنید
            </h1>

            <p className={styles.subtitle}>
              خرید، فروش، رهن و اجاره ملک با مشاوره تخصصی، قیمت منصفانه و قرارداد مطمئن؛ از اولین
              بازدید تا تحویل کلید کنار شما هستیم.
            </p>

            <div className={styles.actions}>
              <Link href="/listings" className={styles.ctaMain}>
                <Icon name="search" />
                مشاهده آگهی‌ها
              </Link>
              <a href={SITE.phoneHref} className={styles.ctaGhost}>
                <Icon name="headset" />
                مشاوره رایگان
              </a>
            </div>

            <div className={styles.proof}>
              <div className={styles.avatars} aria-hidden="true">
                {AVATARS.map((item) => (
                  <span key={item.letter} className={item.tone}>
                    {item.letter}
                  </span>
                ))}
              </div>
              <div className={styles.proofText}>
                <span className={styles.stars} aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Icon key={star} name="star" />
                  ))}
                </span>
                <span>
                  <strong>۴.۹ از ۵</strong> · رضایت بیش از ۱۲۰۰ مشتری
                </span>
              </div>
            </div>

            <ul className={styles.trust}>
              {TRUST.map((item) => (
                <li key={item.text}>
                  <Icon name={item.icon} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.visual}>
            <div className={styles.frameMain}>
              <Image
                src="/images/photo-1600585154340-be6161a56a0c.jpg"
                alt="خانه مدرن با معماری خاص در دهدشت"
                fill
                priority
                quality={82}
                sizes="(max-width: 1024px) 92vw, 620px"
                className={styles.photoMain}
              />
              <span className={styles.frameShade} aria-hidden="true" />
              <span className={styles.tagTop}>
                <Icon name="heart" />
                منتخب مشتریان
              </span>
              <div className={styles.statCard}>
                <strong>+۲۵۰۰</strong>
                <span>معامله موفق</span>
              </div>
            </div>

            <div className={styles.frameSmall}>
              <Image
                src="/images/photo-1600607687939-ce8a6c25118c.jpg"
                alt="نمای داخلی مدرن یک واحد مسکونی"
                fill
                quality={74}
                sizes="(max-width: 1024px) 42vw, 240px"
                className={styles.photoSmall}
              />
            </div>

            <div className={styles.floatCard}>
              <span className={styles.floatIcon} aria-hidden="true">
                <Icon name="home" />
              </span>
              <div>
                <small>فایل‌های فعال</small>
                <strong>۱۲+ ملک ویژه</strong>
              </div>
            </div>
          </div>
        </div>

        <div className={`container ${styles.searchWrap}`}>
          <SearchBar />
        </div>
      </div>
    </section>
  );
}
