"use client";

import Icon from "./Icon";
import { useApp } from "@/components/providers/AppContext";
import styles from "./FavoriteButton.module.css";

export default function FavoriteButton({ slug, className = "" }) {
  const { favorites, toggleFavorite, notify } = useApp();
  const isFav = favorites.includes(slug);

  const handleClick = () => {
    toggleFavorite(slug);
    notify(isFav ? "از علاقه‌مندی‌ها حذف شد." : "به علاقه‌مندی‌ها اضافه شد.");
  };

  return (
    <button
      type="button"
      className={`${styles.fav} ${isFav ? styles.active : ""} ${className}`}
      onClick={handleClick}
      aria-pressed={isFav}
      aria-label={isFav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
    >
      <Icon name="heart" />
      <span>{isFav ? "ذخیره شده" : "ذخیره ملک"}</span>
    </button>
  );
}
