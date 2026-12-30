import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { cities, cityCount } from "@/lib/data";
import { faNumber } from "@/lib/format";
import styles from "./Cities.module.css";

export default function Cities() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="cities-title">
      <div className="container">
        <SectionHeading
          eyebrow="پوشش خدمات"
          icon="pin"
          title={<span id="cities-title">ملک خود را در کدام شهر جستجو می‌کنید؟</span>}
          text="علاوه بر دهدشت، در شهرهای مهم استان کهگیلویه و بویراحمد و شهرهای همسایه نیز فایل‌های ملکی فعال داریم."
        />

        <div className={styles.grid}>
          {cities.map((city) => (
            <Link key={city.slug} href={`/listings?city=${city.slug}`} className={styles.card}>
              <Image
                src={city.image}
                alt={`شهر ${city.name}`}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className={styles.img}
              />
              <div className={styles.content}>
                <div>
                  <strong>{city.name}</strong>
                  <small>
                    {city.tagline} · {faNumber(cityCount(city.slug))} آگهی فعال
                  </small>
                </div>
                <span className={styles.arrow} aria-hidden="true">
                  <Icon name="arrow-left" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
