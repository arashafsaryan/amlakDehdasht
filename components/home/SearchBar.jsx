"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { cities, DEAL_TYPES, PROPERTY_TYPES } from "@/lib/data";
import styles from "./SearchBar.module.css";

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
      <div className={styles.field}>
        <label htmlFor="searchCity">
          <Icon name="pin" />
          شهر
        </label>
        <select id="searchCity" value={city} onChange={(event) => setCity(event.target.value)}>
          <option value="all">همه شهرها</option>
          {cities.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="searchDeal">
          <Icon name="key" />
          نوع معامله
        </label>
        <select id="searchDeal" value={deal} onChange={(event) => setDeal(event.target.value)}>
          <option value="all">همه انواع</option>
          {DEAL_TYPES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="searchType">
          <Icon name="home" />
          نوع ملک
        </label>
        <select id="searchType" value={type} onChange={(event) => setType(event.target.value)}>
          <option value="all">همه املاک</option>
          {PROPERTY_TYPES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className={`primaryBtn ${styles.submit}`}>
        <Icon name="search" />
        جستجو
      </button>
    </form>
  );
}
