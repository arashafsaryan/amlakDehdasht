"use client";

import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { useApp } from "@/components/providers/AppContext";
import { DEAL_LABELS, faNumber, priceParts } from "@/lib/format";
import styles from "./PropertyCard.module.css";

export default function PropertyCard({
  property,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}) {
  const { favorites, toggleFavorite, notify } = useApp();
  const isFav = favorites.includes(property.slug);
  const price = priceParts(property);
  const href = `/listings/${property.slug}`;

  const handleFavorite = () => {
    toggleFavorite(property.slug);
    notify(isFav ? "از علاقه‌مندی‌ها حذف شد." : "به علاقه‌مندی‌ها اضافه شد.");
  };

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link href={href} className={styles.mediaLink} aria-label={property.title} tabIndex={-1}>
          <Image
            src={property.image}
            alt={`${property.title} در ${property.district}، ${property.city}`}
            fill
            sizes={sizes}
            quality={70}
            priority={priority}
            className={styles.img}
          />
        </Link>
        <span className={`${styles.badge} ${styles[property.dealType] || ""}`}>
          {DEAL_LABELS[property.dealType]}
        </span>
        <button
          type="button"
          className={`${styles.fav} ${isFav ? styles.favActive : ""}`}
          onClick={handleFavorite}
          aria-pressed={isFav}
          aria-label={isFav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
        >
          <Icon name="heart" />
        </button>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link href={href}>{property.title}</Link>
        </h3>
        <p className={styles.location}>
          <Icon name="pin" />
          {property.district}، {property.city}
        </p>

        <div className={styles.meta}>
          <span>
            <Icon name="ruler" />
            {faNumber(property.area)} متر
          </span>
          {property.bedrooms ? (
            <span>
              <Icon name="bed" />
              {faNumber(property.bedrooms)} خواب
            </span>
          ) : null}
          <span>
            <Icon name="building" />
            {property.propertyType}
          </span>
        </div>

        <div className={styles.price}>
          {price.main} <small>{price.suffix}</small>
        </div>
        {price.deposit ? <div className={styles.deposit}>ودیعه {price.deposit} تومان</div> : null}

        <Link href={href} className={styles.details}>
          مشاهده جزئیات
          <Icon name="arrow-left" />
        </Link>
      </div>
    </article>
  );
}
