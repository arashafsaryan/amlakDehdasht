"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import Select from "@/components/ui/Select";
import { cities, PROPERTY_TYPES } from "@/lib/data";
import { AREA_RANGES, PRICE_RANGES } from "@/lib/format";
import styles from "./SearchBar.module.css";

const CITY_OPTIONS = [
  { value: "all", label: "همه مناطق" },
  ...cities.map((item) => ({ value: item.slug, label: item.name })),
];

const PRICE_OPTIONS = [
  { value: "all", label: "همه بازه‌ها" },
  ...PRICE_RANGES.map((item) => ({ value: item.value, label: item.label })),
];

const AREA_OPTIONS = [
  { value: "all", label: "همه متراژها" },
  ...AREA_RANGES.map((item) => ({ value: item.value, label: item.label })),
];

const TYPE_OPTIONS = [
  { value: "all", label: "همه املاک" },
  ...PROPERTY_TYPES.map((item) => ({ value: item, label: item })),
];

export default function SearchBar() {
  const router = useRouter();
  const [city, setCity] = useState("all");
  const [price, setPrice] = useState("all");
  const [area, setArea] = useState("all");
  const [type, setType] = useState("all");

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (city !== "all") params.set("city", city);
    if (price !== "all") params.set("price", price);
    if (area !== "all") params.set("area", area);
    if (type !== "all") params.set("type", type);
    const query = params.toString();
    router.push(query ? `/listings?${query}` : "/listings");
  };

  return (
    <form className={styles.bar} onSubmit={handleSubmit} role="search" aria-label="جستجوی ملک">
      <div className={styles.fields}>
        <div className={styles.field}>
          <span className={styles.iconTile} aria-hidden="true">
            <Icon name="pin" />
          </span>
          <div className={styles.fieldBody}>
            <span className={styles.label}>منطقه</span>
            <Select
              variant="search"
              value={city}
              onChange={setCity}
              options={CITY_OPTIONS}
              ariaLabel="انتخاب منطقه"
            />
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.iconTile} aria-hidden="true">
            <Icon name="layers" />
          </span>
          <div className={styles.fieldBody}>
            <span className={styles.label}>محدوده قیمت</span>
            <Select
              variant="search"
              value={price}
              onChange={setPrice}
              options={PRICE_OPTIONS}
              ariaLabel="انتخاب محدوده قیمت"
            />
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.iconTile} aria-hidden="true">
            <Icon name="ruler" />
          </span>
          <div className={styles.fieldBody}>
            <span className={styles.label}>متراژ</span>
            <Select
              variant="search"
              value={area}
              onChange={setArea}
              options={AREA_OPTIONS}
              ariaLabel="انتخاب متراژ"
            />
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.iconTile} aria-hidden="true">
            <Icon name="home" />
          </span>
          <div className={styles.fieldBody}>
            <span className={styles.label}>نوع ملک</span>
            <Select
              variant="search"
              value={type}
              onChange={setType}
              options={TYPE_OPTIONS}
              ariaLabel="انتخاب نوع ملک"
            />
          </div>
        </div>
      </div>

      <button type="submit" className={styles.submit}>
        <Icon name="search" />
        <span>جستجو</span>
        <Icon name="arrow-left" className={styles.submitArrow} />
      </button>
    </form>
  );
}
