import Image from "next/image";
import Icon from "@/components/ui/Icon";
import SearchBar from "./SearchBar";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className={styles.pill}>
            <Icon name="sparkles" />
            مشاور املاک تخصصی در کهگیلویه و بویراحمد
          </span>

          <h1 className={styles.title}>
            خانه رویایی خود را در <span>دهدشت</span> پیدا کنید
          </h1>

          <p className={styles.subtitle}>
            خرید، فروش، رهن و اجاره ملک با مشاوره تخصصی، قیمت منصفانه و قرارداد مطمئن.
          </p>

          <div className={styles.trust}>
            <span className={styles.chip}>
              <Icon name="shield" />
              قرارداد مطمئن
            </span>
            <span className={styles.chip}>
              <Icon name="headset" />
              مشاوره رایگان
            </span>
            <span className={styles.chip}>
              <Icon name="clock" />
              پاسخگویی سریع
            </span>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.blob} aria-hidden="true" />
          <div className={styles.photoWrap}>
            <Image
              src="/images/photo-1600585154340-be6161a56a0c.jpg"
              alt="خانه مدرن با استخر و نورپردازی"
              fill
              priority
              quality={78}
              sizes="(max-width: 1024px) 90vw, 560px"
              className={styles.photo}
            />
          </div>

          <div className={styles.bubble}>
            <div>
              تجربه‌ای متفاوت
              <br />
              در جستجوی ملک
            </div>
            <Icon name="heart" />
          </div>

          <div className={styles.mini} aria-hidden="true">
            <svg viewBox="0 0 350 300">
              <use href="#cute-house-scene" />
            </svg>
          </div>
        </div>
      </div>

      <div className="container">
        <SearchBar />
      </div>
    </section>
  );
}
