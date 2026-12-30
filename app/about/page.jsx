import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Testimonials from "@/components/ui/Testimonials";
import CtaBanner from "@/components/ui/CtaBanner";
import Icon from "@/components/ui/Icon";
import { stats, values } from "@/lib/data";
import styles from "./about.module.css";

export const metadata = {
  title: "درباره ما | مشاور املاک معتبر در دهدشت",
  description:
    "با املاک دهدشت آشنا شوید؛ بیش از ۱۲ سال تجربه، ۲۵۰۰ معامله موفق و تیمی متخصص برای خرید، فروش، رهن و اجاره ملک در دهدشت و استان کهگیلویه و بویراحمد.",
};

const CHECKS = [
  "بررسی دقیق سند و مدارک ملک",
  "قیمت‌گذاری بر اساس داده‌های بازار",
  "قرارداد شفاف و مطمئن",
  "پشتیبانی کامل پس از معامله",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="درباره ما"
        icon="users"
        title={
          <>
            همراه مطمئن شما در بازار <span className="textGradient">املاک دهدشت</span>
          </>
        }
        text="ما یک تیم محلی و متخصص هستیم که سال‌هاست در دهدشت و شهرهای اطراف به خانواده‌ها کمک می‌کنیم خانه مناسب خود را پیدا کنند."
        breadcrumb={[{ label: "درباره ما" }]}
      />

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="about-story-title">
        <div className="container">
          <div className={styles.story}>
            <div className={styles.visual}>
              <div className={styles.imageWrap}>
                <Image
                  src="/images/photo-1560518883-ce09059eeffa.jpg"
                  alt="مشاور املاک در حال تحویل کلید خانه"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className={styles.img}
                />
              </div>
              <div className={styles.rating}>
                <span className={styles.ratingNum}>۴.۹</span>
                <div>
                  <div className={styles.stars} aria-label="امتیاز ۴.۹ از ۵">
                    ★★★★★
                  </div>
                  <small>رضایت بیش از ۱۲۰۰ مشتری</small>
                </div>
              </div>
            </div>

            <div className={styles.copy}>
              <span className={styles.pill}>
                <Icon name="sparkles" />
                داستان ما
              </span>
              <h2 id="about-story-title">از یک دفتر کوچک تا معتبرترین مشاور املاک دهدشت</h2>
              <p>
                املاک دهدشت کار خود را با یک هدف ساده شروع کرد: معامله ملک باید بدون استرس و
                ابهام باشد. ما با شناخت دقیق محله‌های دهدشت و نیاز خانواده‌ها، در کنار شما می‌مانیم
                تا بهترین تصمیم را بگیرید.
              </p>
              <p>
                امروز با تیمی از مشاوران متخصص و کارشناسان ارزش‌گذاری، در خرید، فروش، رهن و اجاره
                ملک در دهدشت، یاسوج، گچساران و بهبهان در خدمت شماییم.
              </p>

              <ul className={styles.checks}>
                {CHECKS.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className={styles.actions}>
                <Link href="/listings" className="primaryBtn">
                  مشاهده آگهی‌ها
                  <Icon name="arrow-left" />
                </Link>
                <Link href="/contact" className="glassBtn">
                  تماس با کارشناسان
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.stats}>
            {stats.map((item) => (
              <div key={item.label} className={`glassPanel ${styles.stat}`}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sectionSoft" aria-labelledby="about-values-title">
        <div className="container">
          <SectionHeading
            eyebrow="ارزش‌های ما"
            icon="shield"
            title={<span id="about-values-title">چرا خانواده‌ها به ما اعتماد می‌کنند؟</span>}
            text="چهار اصل ساده که در همه معاملات به آن پایبند هستیم."
          />

          <div className={styles.valuesGrid}>
            {values.map((value) => (
              <article key={value.title} className={`glassPanel ${styles.valueCard}`}>
                <div className={styles.valueIcon}>
                  <Icon name={value.icon} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label="نظرات مشتریان">
        <Testimonials />
      </section>

      <section className={`section ${styles.ctaSection}`}>
        <CtaBanner
          title="آماده‌اید ملک خود را با خیال راحت معامله کنید؟"
          text="برای مشاوره رایگان و کارشناسی ملک، همین حالا با املاک دهدشت تماس بگیرید."
          primary={{ href: "/contact", label: "درخواست مشاوره رایگان", icon: "headset" }}
          secondary={{ href: "/listings", label: "مشاهده آگهی‌ها" }}
        />
      </section>
    </>
  );
}
