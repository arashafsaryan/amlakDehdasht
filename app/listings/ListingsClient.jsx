"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Icon from "@/components/ui/Icon";
import PropertyCard from "@/components/ui/PropertyCard";
import { cities, DEAL_TYPES, PROPERTY_TYPES, properties } from "@/lib/data";
import { faNumber, normalizeDigits } from "@/lib/format";
import styles from "./ListingsClient.module.css";

const TABS = [{ value: "all", label: "همه آگهی‌ها" }, ...DEAL_TYPES];

const SORTS = [
  { value: "newest", label: "جدیدترین" },
  { value: "cheapest", label: "ارزان‌ترین" },
  { value: "expensive", label: "گران‌ترین" },
  { value: "largest", label: "بزرگ‌ترین متراژ" },
];

const priceValue = (property) => (property.dealType === "rent" ? property.deposit || 0 : property.price);

const SORTERS = {
  newest: (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  cheapest: (a, b) => priceValue(a) - priceValue(b),
  expensive: (a, b) => priceValue(b) - priceValue(a),
  largest: (a, b) => b.area - a.area,
};

export default function ListingsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [deal, setDeal] = useState(() => {
    const value = searchParams.get("deal");
    return DEAL_TYPES.some((item) => item.value === value) ? value : "all";
  });
  const [city, setCity] = useState(() => {
    const value = searchParams.get("city");
    return cities.some((item) => item.slug === value) ? value : "all";
  });
  const [type, setType] = useState(() => {
    const value = searchParams.get("type");
    return PROPERTY_TYPES.includes(value) ? value : "all";
  });
  const [keyword, setKeyword] = useState(() => searchParams.get("q") || "");
  const [sort, setSort] = useState("newest");

  // Keep the URL in sync so filters survive refresh and back navigation.
  useEffect(() => {
    const params = new URLSearchParams();
    if (deal !== "all") params.set("deal", deal);
    if (city !== "all") params.set("city", city);
    if (type !== "all") params.set("type", type);
    if (keyword.trim()) params.set("q", keyword.trim());
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [deal, city, type, keyword, pathname, router]);

  const results = useMemo(() => {
    const needle = normalizeDigits(keyword).trim().toLowerCase();

    return properties
      .filter((property) => (deal === "all" ? true : property.dealType === deal))
      .filter((property) => (city === "all" ? true : property.citySlug === city))
      .filter((property) => (type === "all" ? true : property.propertyType === type))
      .filter((property) => {
        if (!needle) return true;
        const haystack = normalizeDigits(
          `${property.title} ${property.district} ${property.city} ${property.propertyType} ${property.features.join(" ")}`
        ).toLowerCase();
        return haystack.includes(needle);
      })
      .sort(SORTERS[sort] || SORTERS.newest);
  }, [deal, city, type, keyword, sort]);

  const hasActiveFilters = deal !== "all" || city !== "all" || type !== "all" || keyword.trim() !== "";

  const resetFilters = () => {
    setDeal("all");
    setCity("all");
    setType("all");
    setKeyword("");
    setSort("newest");
  };

  return (
    <div>
      <div className={`glassPanel ${styles.toolbar}`}>
        <div className={styles.tabs} role="group" aria-label="فیلتر نوع معامله">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              className={`${styles.tab} ${deal === tab.value ? styles.tabActive : ""}`}
              onClick={() => setDeal(tab.value)}
              aria-pressed={deal === tab.value}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.tools}>
          <div className={styles.searchBox}>
            <label htmlFor="listKeyword" className="sr-only">
              جستجو در آگهی‌ها
            </label>
            <Icon name="search" />
            <input
              id="listKeyword"
              type="search"
              placeholder="جستجو: محله، عنوان، ویژگی..."
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
            />
          </div>

          <label htmlFor="listCity" className="sr-only">
            فیلتر شهر
          </label>
          <select
            id="listCity"
            className={styles.select}
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            <option value="all">همه شهرها</option>
            {cities.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>

          <label htmlFor="listType" className="sr-only">
            فیلتر نوع ملک
          </label>
          <select
            id="listType"
            className={styles.select}
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="all">همه املاک</option>
            {PROPERTY_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label htmlFor="listSort" className="sr-only">
            ترتیب نمایش
          </label>
          <select
            id="listSort"
            className={styles.select}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            {SORTS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            className={`glassBtn ${styles.reset}`}
            onClick={resetFilters}
            disabled={!hasActiveFilters && sort === "newest"}
          >
            <Icon name="x" />
            حذف فیلترها
          </button>
        </div>
      </div>

      <div className={styles.metaBar}>
        <span>
          نمایش <strong>{faNumber(results.length)}</strong> آگهی از مجموع {faNumber(properties.length)} ملک
        </span>
        {city !== "all" ? (
          <span>شهر انتخاب‌شده: {cities.find((item) => item.slug === city)?.name}</span>
        ) : (
          <span>دهدشت و شهرهای اطراف</span>
        )}
      </div>

      {results.length ? (
        <div className={styles.grid}>
          {results.map((property, index) => (
            <PropertyCard
              key={property.slug}
              property={property}
              priority={index < 3}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ))}
        </div>
      ) : (
        <div className={`glassPanel ${styles.empty}`}>
          <div className={styles.emptyIcon}>
            <Icon name="search" />
          </div>
          <h2>ملکی با این مشخصات پیدا نشد</h2>
          <p>فیلترها را تغییر دهید یا فیلترها را حذف کنید تا همه آگهی‌ها را ببینید.</p>
          <button type="button" className={`primaryBtn ${styles.emptyBtn}`} onClick={resetFilters}>
            حذف همه فیلترها
          </button>
        </div>
      )}
    </div>
  );
}
