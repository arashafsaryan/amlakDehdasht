import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import ListingsClient from "./ListingsClient";

export const metadata = {
  title: "آگهی‌های ملک در دهدشت و شهرهای اطراف",
  description:
    "فهرست کامل آگهی‌های خرید، فروش، رهن و اجاره ملک در دهدشت، یاسوج، گچساران و بهبهان. جستجو و فیلتر سریع بر اساس شهر، نوع معامله و متراژ.",
};

export default function ListingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="آگهی‌های ملک"
        icon="home"
        title={
          <>
            ملک موردعلاقه خود را در <span className="textGradient">دهدشت</span> پیدا کنید
          </>
        }
        text="فهرست کامل ملک‌های خرید، فروش، رهن و اجاره در دهدشت و شهرهای اطراف. با فیلترها سریع‌تر جستجو کنید."
        breadcrumb={[{ label: "آگهی‌ها" }]}
      />

      <section className="section" style={{ paddingTop: 0 }} aria-label="فهرست آگهی‌ها">
        <div className="container">
          <Suspense fallback={<p style={{ textAlign: "center", color: "var(--muted)" }}>در حال بارگذاری آگهی‌ها...</p>}>
            <ListingsClient />
          </Suspense>
        </div>
      </section>
    </>
  );
}
