import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/ui/Icon";
import PropertyCard from "@/components/ui/PropertyCard";
import FavoriteButton from "@/components/ui/FavoriteButton";
import SectionHeading from "@/components/ui/SectionHeading";
import { cities, findProperty, properties, SITE } from "@/lib/data";
import { DEAL_LABELS, faNumber, priceParts, toman } from "@/lib/format";
import styles from "./PropertyDetail.module.css";

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const property = findProperty(slug);
  if (!property) return { title: "ملک پیدا نشد" };

  return {
    title: `${property.title} در ${property.district}، ${property.city}`,
    description: property.description,
  };
}

export default async function PropertyPage({ params }) {
  const { slug } = await params;
  const property = findProperty(slug);
  if (!property) notFound();

  const price = priceParts(property);
  const listingCode = faNumber(properties.findIndex((item) => item.slug === property.slug) + 101);
  const priceNote =
    property.dealType === "rent" && property.deposit ? `ودیعه ${toman(property.deposit)}` : null;
  const city = cities.find((item) => item.slug === property.citySlug);
  const related = [
    ...properties.filter((item) => item.citySlug === property.citySlug && item.slug !== property.slug),
    ...properties.filter((item) => item.citySlug !== property.citySlug && item.slug !== property.slug),
  ].slice(0, 3);

  const waText = encodeURIComponent(
    `سلام، درباره آگهی «${property.title}» در ${property.district}، ${property.city} سوال داشتم.`
  );

  return (
    <div className={styles.wrap}>
      <div className="container">
        <nav aria-label="مسیر صفحه" className={styles.crumbs}>
          <Link href="/">صفحه اصلی</Link>
          <span className={styles.crumb}>
            <Icon name="chevron-left" />
            <Link href="/listings">آگهی‌ها</Link>
          </span>
          <span className={styles.crumb}>
            <Icon name="chevron-left" />
            <span className={styles.current} aria-current="page">
              {property.title}
            </span>
          </span>
        </nav>

        <div className={styles.layout}>
          <div className={styles.main}>
            <div className={styles.gallery}>
              <Image
                src={property.image}
                alt={`${property.title} در ${property.district}، ${property.city}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 62vw"
                className={styles.galleryImg}
              />
              <span className={`${styles.badge} ${styles[property.dealType] || ""}`}>
                {DEAL_LABELS[property.dealType]}
              </span>
              <div className={styles.favSlot}>
                <FavoriteButton slug={property.slug} />
              </div>
            </div>

            <div className={`glassPanel ${styles.card}`}>
              <div className={styles.topRow}>
                <div>
                  <h1 className={styles.title}>{property.title}</h1>
                  <p className={styles.location}>
                    <Icon name="pin" />
                    {property.district}، {property.city}
                    {city ? ` (${city.tagline})` : ""}
                  </p>
                </div>
                <div className={styles.priceBox}>
                  <div className={styles.price}>
                    {price.main} <small>{price.suffix}</small>
                  </div>
                  {priceNote ? <span className={styles.priceNote}>{priceNote}</span> : null}
                </div>
              </div>

              <div className={styles.specs}>
                <div className={styles.spec}>
                  <Icon name="ruler" />
                  <strong>{faNumber(property.area)} متر</strong>
                  <span>متراژ</span>
                </div>
                {property.bedrooms ? (
                  <div className={styles.spec}>
                    <Icon name="bed" />
                    <strong>{faNumber(property.bedrooms)} خواب</strong>
                    <span>اتاق خواب</span>
                  </div>
                ) : null}
                {property.bathrooms ? (
                  <div className={styles.spec}>
                    <Icon name="bath" />
                    <strong>{faNumber(property.bathrooms)} سرویس</strong>
                    <span>سرویس بهداشتی</span>
                  </div>
                ) : null}
                <div className={styles.spec}>
                  <Icon name="building" />
                  <strong>{property.propertyType}</strong>
                  <span>نوع ملک</span>
                </div>
                {property.yearBuilt ? (
                  <div className={styles.spec}>
                    <Icon name="clock" />
                    <strong>{property.yearBuilt}</strong>
                    <span>سال ساخت</span>
                  </div>
                ) : null}
                {property.parking ? (
                  <div className={styles.spec}>
                    <Icon name="car" />
                    <strong>دارد</strong>
                    <span>پارکینگ</span>
                  </div>
                ) : null}
              </div>
            </div>

            <div className={`glassPanel ${styles.card}`}>
              <h2 className={styles.sectionTitle}>توضیحات ملک</h2>
              <p className={styles.desc}>{property.description}</p>

              <h3 className={styles.sectionTitle} style={{ marginTop: 22 }}>
                امکانات و ویژگی‌ها
              </h3>
              <div className={styles.chips}>
                {property.features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>

              <Link href="/contact" className={`primaryBtn ${styles.callBtn}`} style={{ padding: "0 24px" }}>
                <Icon name="headset" />
                درخواست بازدید حضوری
              </Link>
            </div>
          </div>

          <aside className={styles.aside}>
            <div className={`glassPanel ${styles.consultant}`}>
              <div className={styles.avatar} aria-hidden="true">
                {SITE.consultant.charAt(0)}
              </div>
              <strong>{SITE.consultant}</strong>
              <small>{SITE.consultantRole}</small>
              <div className={styles.contactBtns}>
                <a href={SITE.phoneHref} className={`primaryBtn ${styles.callBtn}`}>
                  <Icon name="phone" />
                  تماس: {SITE.phone}
                </a>
                <a
                  href={`${SITE.whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glassBtn ${styles.waBtn}`}
                >
                  <Icon name="whatsapp" />
                  گفتگو در واتساپ
                </a>
              </div>
              <p className={styles.note}>
                مشاوره و هماهنگی بازدید کاملاً رایگان است. کد ملک: {listingCode}
              </p>
            </div>

            <div className={`glassPanel ${styles.metaCard}`}>
              <div className={styles.metaRow}>
                <span>نوع معامله</span>
                <strong>{DEAL_LABELS[property.dealType]}</strong>
              </div>
              <div className={styles.metaRow}>
                <span>موقعیت</span>
                <strong>
                  {property.city}، {property.district}
                </strong>
              </div>
              {property.floor ? (
                <div className={styles.metaRow}>
                  <span>طبقه / موقعیت</span>
                  <strong>{property.floor}</strong>
                </div>
              ) : null}
              <div className={styles.metaRow}>
                <span>تاریخ انتشار</span>
                <strong>{property.publishedAt}</strong>
              </div>
            </div>
          </aside>
        </div>

        {related.length ? (
          <section className={styles.related} aria-labelledby="related-title">
            <SectionHeading
              align="start"
              eyebrow="پیشنهادهای مشابه"
              icon="home"
              title={<span id="related-title">ملک‌های مشابه که ممکن است بپسندید</span>}
            />
            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <PropertyCard
                  key={item.slug}
                  property={item}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
