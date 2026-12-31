"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Icon from "@/components/ui/Icon";
import Select from "@/components/ui/Select";
import PropertyCard from "@/components/ui/PropertyCard";
import {
  AREA_RANGES,
  cities,
  DEAL_TYPES,
  PRICE_RANGES,
  PROPERTY_TYPES,
  properties,
} from "@/lib/data";
import { faNumber, inRange, normalizeDigits } from "@/lib/format";
import styles from "./ListingsClient.module.css";

const TABS = [{ value: "all", label: "همه آگهی‌ها" }, ...DEAL_TYPES];

const SORTS = [
  { value: "newest", label: "جدیدترین" },
  { value: "cheapest", label: "ارزان‌ترین" },
  { value: "expensive", label: "گران‌ترین" },
  { value: "largest", label: "بزرگ‌ترین متراژ" },
];

const CITY_OPTIONS = [
  { value: "all", label: "همه شهرها" },
  ...cities.map((item) => ({ value: item.slug, label: item.name })),
];

const TYPE_OPTIONS = [
  { value: "all", label: "همه املاک" },
  ...PROPERTY_TYPES.map((item) => ({ value: item, label: item })),
];

const PRICE_OPTIONS = [
  { value: "all", label: "همه قیمت‌ها" },
  ...PRICE_RANGES.map((item) => ({ value: item.value, label: item.label })),
];

const AREA_OPTIONS = [
  { value: "all", label: "همه متراژها" },
  ...AREA_RANGES.map((item) => ({ value: item.value, label: item.label })),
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
  const [price, setPrice] = useState(() => {
    const value = searchParams.get("price");
    return PRICE_RANGES.some((item) => item.value === value) ? value : "all";
  });
  const [area, setArea] = useState(() => {
    const value = searchParams.get("area");
    return AREA_RANGES.some((item) => item.value === value) ? value : "all";
  });
  const [keyword, setKeyword] = useState(() => searchParams.get("q") || "");
  const [sort, setSort] = useState("newest");

  // Keep the URL in sync so filters survive refresh and back navigation.
  useEffect(() => {
    const params = new URLSearchParams();
    if (deal !== "all") params.set("deal", deal);
    if (city !== "all") params.set("city", city);
    if (type !== "all") params.set("type", type);
    if (price !== "all") params.set("price", price);
    if (area !== "all") params.set("area", area);
    if (keyword.trim()) params.set("q", keyword.trim());
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [deal, city, type, price, area, keyword, pathname, router]);

  const results = useMemo(() => {
    const needle = normalizeDigits(keyword).trim().toLowerCase();

    return properties
      .filter((property) => (deal === "all" ? true : property.dealType === deal))
      .filter((property) => (city === "all" ? true : property.citySlug === city))
      .filter((property) => (type === "all" ? true : property.propertyType === type))
      .filter((property) => inRange(property.price, price, 1e9))
      .filter((property) => inRange(property.area, area, 1))
      .filter((property) => {
        if (!needle) return true;
        const haystack = normalizeDigits(
          `${property.title} ${property.district} ${property.city} ${property.propertyType} ${property.features.join(" ")}`
        ).toLowerCase();
        return haystack.includes(needle);
      })
      .sort(SORTERS[sort] || SORTERS.newest);
  }, [deal, city, type, price, area, keyword, sort]);

  const hasActiveFilters =
    deal !== "all" || city !== "all" || type !== "all" || price !== "all" || area !== "all" || keyword.trim() !== "";

  const resetFilters = () => {
    setDeal("all");
    setCity("all");
    setType("all");
    setPrice("all");
    setArea("all");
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

          <Select
            className={styles.select}
            value={city}
            onChange={setCity}
            options={CITY_OPTIONS}
            ariaLabel="فیلتر شهر"
          />

          <Select
            className={styles.select}
            value={type}
            onChange={setType}
            options={TYPE_OPTIONS}
            ariaLabel="فیلتر نوع ملک"
          />

          <Select
            className={styles.select}
            value={price}
            onChange={setPrice}
            options={PRICE_OPTIONS}
            ariaLabel="فیلتر محدوده قیمت"
          />

          <Select
            className={styles.select}
            value={area}
            onChange={setArea}
            options={AREA_OPTIONS}
            ariaLabel="فیلتر متراژ"
          />

          <Select
            className={styles.select}
            value={sort}
            onChange={setSort}
            options={SORTS}
            ariaLabel="ترتیب نمایش"
          />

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
