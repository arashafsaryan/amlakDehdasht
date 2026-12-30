import Link from "next/link";
import Icon from "@/components/ui/Icon";
import PropertyCard from "@/components/ui/PropertyCard";
import { properties, whyPoints } from "@/lib/data";
import styles from "./FeaturedShowcase.module.css";

export default function FeaturedShowcase() {
  const featured = properties.filter((property) => property.featured).slice(0, 3);

  return (
    <section className={`section ${styles.section}`} aria-labelledby="featured-title">
      <div className={`container ${styles.layout}`}>
        <aside className={`glassPanel ${styles.why}`}>
          <h2 className={styles.whyTitle}>
            <span className={styles.whyIcon} aria-hidden="true" />
            چرا املاک دهدشت؟
          </h2>
          <ul className={styles.whyList}>
            {whyPoints.map((point) => (
              <li key={point.text}>
                <Icon name={point.icon} />
                {point.text}
              </li>
            ))}
          </ul>
          <div className={styles.art} aria-hidden="true">
            <svg viewBox="0 0 350 300">
              <use href="#cute-house-scene" />
            </svg>
          </div>
        </aside>

        <div className={styles.main}>
          <div className={styles.head}>
            <div>
              <span className={styles.eyebrow}>ویژه‌ترین آگهی‌ها</span>
              <h2 id="featured-title">پیشنهادهای منتخب املاک دهدشت</h2>
            </div>
            <Link href="/listings" className={`glassBtn ${styles.viewAll}`}>
              مشاهده همه آگهی‌ها
              <Icon name="arrow-left" />
            </Link>
          </div>

          <div className={styles.grid}>
            {featured.map((property, index) => (
              <PropertyCard
                key={property.slug}
                property={property}
                priority={index < 2}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
