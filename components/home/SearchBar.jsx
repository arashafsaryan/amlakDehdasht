"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import Select from "@/components/ui/Select";
import { cities, DEAL_TYPES, PROPERTY_TYPES } from "@/lib/data";
import styles from "./SearchBar.module.css";

const CITY_OPTIONS = [
  { value: "all", label: "همه شهرها" },
  ...cities.map((item) => ({ value: item.slug, label: item.name })),
];

const DEAL_OPTIONS = [
  { value: "all", label: "همه انواع معامله" },
  ...DEAL_TYPES.map((item) => ({ value: item.value, label: item.label })),
];

const TYPE_OPTIONS = [
  { value: "all", label: "همه املاک" },
  ...PROPERTY_TYPES.map((item) => ({ value: item, label: item })),
];

export default function SearchBar() {
  const router = useRouter();
  const [city, setCity] = useState("all");
  const [deal, setDeal] = useState("all");
  const [type, setType] = useState("all");

  const handleSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (city !== "all") params.set("city", city);
    if (deal !== "all") params.set("deal", deal);
    if (type !== "all") params.set("type", type);
    const query = params.toString();
    router.push(query ? `/listings?${query}` : "/listings");
  };

  return (
    <form className={styles.bar} onSubmit={handleSubmit} role="search" aria-label="جستجوی ملک">
      <div className={styles.fields}>
        <div className={styles.field}>
          <span className={styles.tile} aria-hidden="true">
            <Icon name="pin" />
          </span>
          <div className={styles.fieldBody}>
            <span className={styles.label}>شهر</span>
            <Select
              variant="search"
              value={city}
              onChange={setCity}
              options={CITY_OPTIONS}
              ariaLabel="انتخاب شهر"
            />
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.tile} aria-hidden="true">
            <Icon name="key" />
          </span>
          <div className={styles.fieldBody}>
            <span className={styles.label}>نوع معامله</span>
            <Select
              variant="search"
              value={deal}
              onChange={setDeal}
              options={DEAL_OPTIONS}
              ariaLabel="انتخاب نوع معامله"
            />
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.tile} aria-hidden="true">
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

      <button type="submit" className={`primaryBtn ${styles.submit}`}>
        <Icon name="search" />
        <span>جستجوی ملک</span>
      </button>
    </form>
  );
}
