import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/ui/Icon";
import PropertyCard from "@/components/ui/PropertyCard";
import PropertyGallery from "@/components/ui/PropertyGallery";
import SectionHeading from "@/components/ui/SectionHeading";
import { cities, findProperty, properties, SITE } from "@/lib/data";
import { DEAL_LABELS, faNumber, toman } from "@/lib/format";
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

  const images = property.images?.length ? property.images : [property.image];
  const listingCode = faNumber(properties.findIndex((item) => item.slug === property.slug) + 101);
  const city = cities.find((item) => item.slug === property.citySlug);
  const isRent = property.dealType === "rent";

  const primaryPrice = isRent
    ? { label: "اجاره ماهانه", value: faNumber(property.rent ?? property.price) }
    : property.dealType === "mortgage"
      ? { label: "رهن کامل", value: faNumber(property.price) }
      : { label: "قیمت فروش", value: faNumber(property.price) };

  const specs = [
    { icon: "ruler", value: `${faNumber(property.area)} متر`, label: "متراژ" },
    property.bedrooms
      ? { icon: "bed", value: `${faNumber(property.bedrooms)} خواب`, label: "اتاق خواب" }
      : null,
    property.bathrooms
      ? { icon: "bath", value: `${faNumber(property.bathrooms)} سرویس`, label: "سرویس بهداشتی" }
      : null,
    { icon: "building", value: property.propertyType, label: "نوع ملک" },
    property.yearBuilt ? { icon: "clock", value: property.yearBuilt, label: "سال ساخت" } : null,
    { icon: "car", value: property.parking ? "دارد" : "ندارد", label: "پارکینگ" },
  ].filter(Boolean);

  const metaRows = [
    { label: "نوع معامله", value: DEAL_LABELS[property.dealType] },
    { label: "نوع ملک", value: property.propertyType },
    { label: "موقعیت", value: `${property.city}، ${property.district}` },
    property.floor ? { label: "طبقه / موقعیت", value: property.floor } : null,
    property.yearBuilt ? { label: "سال ساخت", value: property.yearBuilt } : null,
    { label: "کد ملک", value: listingCode },
    { label: "تاریخ انتشار", value: property.publishedAt },
  ].filter(Boolean);

  const related = [
    ...properties.filter((item) => item.citySlug === property.citySlug && item.slug !== property.slug),
    ...properties.filter((item) => item.citySlug !== property.citySlug && item.slug !== property.slug),
  ].slice(0, 3);

  const waText = encodeURIComponent(
    `سلام، درباره آگهی «${property.title}» در ${property.district}، ${property.city} سوال داشتم.`
  );
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${property.city} ${property.district}`
  )}`;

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
            <PropertyGallery
              images={images}
              alt={`${property.title} در ${property.district}، ${property.city}`}
              dealType={property.dealType}
              dealLabel={DEAL_LABELS[property.dealType]}
              slug={property.slug}
            />

            <section className={`glassPanel ${styles.headCard}`} aria-labelledby="property-title">
              <div className={styles.headInfo}>
                <div className={styles.tagRow}>
                  <span className={styles.codeTag}>کد ملک: {listingCode}</span>
                  <span className={styles.codeTag}>{property.propertyType}</span>
                  <span className={styles.codeTag}>انتشار: {property.publishedAt}</span>
                </div>
                <h1 id="property-title" className={styles.title}>
                  {property.title}
                </h1>
                <p className={styles.location}>
                  <Icon name="pin" />
                  {property.district}، {property.city}
                  {city ? ` — ${city.tagline}` : ""}
                </p>
              </div>

              <div className={styles.priceCard}>
                <span className={styles.priceLabel}>{primaryPrice.label}</span>
                <div className={styles.price}>
                  {primaryPrice.value} <small>تومان</small>
                </div>
                {isRent && property.deposit ? (
                  <div className={styles.depositRow}>
                    <span>ودیعه</span>
                    <strong>{toman(property.deposit)}</strong>
                  </div>
                ) : null}
              </div>
            </section>

            <section className={`glassPanel ${styles.card}`} aria-labelledby="specs-title">
              <h2 id="specs-title" className={styles.sectionTitle}>
                مشخصات کلی
              </h2>
              <div className={styles.specs}>
                {specs.map((spec) => (
                  <div key={spec.label} className={styles.spec}>
                    <span className={styles.specIcon} aria-hidden="true">
                      <Icon name={spec.icon} />
                    </span>
                    <div className={styles.specText}>
                      <strong>{spec.value}</strong>
                      <span>{spec.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={`glassPanel ${styles.card}`} aria-labelledby="desc-title">
              <h2 id="desc-title" className={styles.sectionTitle}>
                توضیحات ملک
              </h2>
              <p className={styles.desc}>{property.description}</p>

              <h3 className={`${styles.sectionTitle} ${styles.subTitle}`}>امکانات و ویژگی‌ها</h3>
              <ul className={styles.features}>
                {property.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">
                      <Icon name="check" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section className={`glassPanel ${styles.card}`} aria-labelledby="location-title">
              <h2 id="location-title" className={styles.sectionTitle}>
                موقعیت ملک
              </h2>
              <div className={styles.locationBox}>
                <span className={styles.mapBadge} aria-hidden="true">
                  <Icon name="pin" />
                </span>
                <div className={styles.locationInfo}>
                  <strong>
                    {property.district}، {property.city}
                  </strong>
                  <span>{SITE.address}</span>
                </div>
                <a
                  className={styles.mapBtn}
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  مشاهده روی نقشه
                  <Icon name="chevron-left" />
                </a>
              </div>
            </section>
          </div>

          <aside className={styles.aside}>
            <div className={`glassPanel ${styles.consultant}`}>
              <div className={styles.consultHead}>
                <div className={styles.avatar} aria-hidden="true">
                  {SITE.consultant.charAt(0)}
                </div>
                <strong>{SITE.consultant}</strong>
                <small>{SITE.consultantRole}</small>
                <span className={styles.onlineBadge}>
                  <i aria-hidden="true" />
                  پاسخگویی سریع
                </span>
              </div>
              <div className={styles.consultBody}>
                <div className={styles.contactBtns}>
                  <a href={SITE.phoneHref} className={`primaryBtn ${styles.callBtn}`}>
                    <Icon name="phone" />
                    تماس: {SITE.phone}
                  </a>
                  <a
                    href={`${SITE.whatsapp}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.waBtn}
                  >
                    <Icon name="whatsapp" />
                    گفتگو در واتساپ
                  </a>
                  <Link href="/contact" className={`glassBtn ${styles.visitBtn}`}>
                    <Icon name="headset" />
                    درخواست بازدید حضوری
                  </Link>
                </div>
                <p className={styles.note}>
                  مشاوره و هماهنگی بازدید کاملاً رایگان است. کد ملک: {listingCode}
                </p>
              </div>
            </div>

            <div className={`glassPanel ${styles.metaCard}`}>
              <h3 className={styles.metaTitle}>جزئیات آگهی</h3>
              {metaRows.map((row) => (
                <div key={row.label} className={styles.metaRow}>
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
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
