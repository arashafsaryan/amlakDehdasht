"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import { SITE, services } from "@/lib/data";
import { isValidEmail } from "@/lib/format";
import styles from "./Footer.module.css";

const QUICK_LINKS = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/listings", label: "آگهی‌های ملک" },
  { href: "/services", label: "خدمات ما" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

const POPULAR_SEARCHES = [
  { label: "آپارتمان در دهدشت", href: "/listings?city=dehdasht&type=%D8%A2%D9%BE%D8%A7%D8%B1%D8%AA%D9%85%D8%A7%D9%86" },
  { label: "خرید ویلا", href: "/listings?type=%D9%88%DB%8C%D9%84%D8%A7" },
  { label: "رهن کامل", href: "/listings?deal=mortgage" },
  { label: "اجاره خانه", href: "/listings?deal=rent" },
  { label: "زمین و سرمایه‌گذاری", href: "/listings?type=%D8%B2%D9%85%DB%8C%D9%86" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setMessage("ایمیل معتبر وارد کنید.");
      return;
    }
    setMessage("عضویت شما ثبت شد. جدیدترین آگهی‌ها را دریافت می‌کنید.");
    setEmail("");
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.about}>
            <Logo />
            <p>
              املاک دهدشت همراه مطمئن شما برای خرید، فروش، رهن و اجاره ملک در دهدشت و استان
              کهگیلویه و بویراحمد است. صداقت، شفافیت و پیگیری تا پایان کار، تعهد ماست.
            </p>
            <div className={styles.contactLine}>
              <Icon name="pin" />
              <span>{SITE.address}</span>
            </div>
            <div className={styles.contactLine}>
              <Icon name="phone" />
              <a href={SITE.phoneHref} dir="ltr">
                {SITE.phone}
              </a>
            </div>
            <div className={styles.socials}>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="واتساپ املاک دهدشت">
                <Icon name="whatsapp" />
              </a>
              <a href={`mailto:${SITE.email}`} aria-label="ایمیل املاک دهدشت">
                <Icon name="mail" />
              </a>
              <a href={SITE.phoneHref} aria-label="تماس تلفنی با املاک دهدشت">
                <Icon name="phone" />
              </a>
            </div>
          </div>

          <div className={styles.col}>
            <h4>دسترسی سریع</h4>
            <ul>
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4>جستجوهای پرطرفدار</h4>
            <ul>
              {POPULAR_SEARCHES.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4>خبرنامه املاک</h4>
            <p className={styles.newsletterText}>
              جدیدترین آگهی‌ها و تحلیل‌های بازار ملک دهدشت را در ایمیل خود دریافت کنید.
            </p>
            <form className={styles.newsletterForm} onSubmit={handleSubscribe} noValidate>
              <label htmlFor="newsletterEmail" className="sr-only">
                ایمیل شما
              </label>
              <input
                id="newsletterEmail"
                type="email"
                dir="ltr"
                placeholder="email@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (message) setMessage("");
                }}
              />
              <button type="submit" className="primaryBtn">
                عضویت
              </button>
            </form>
            {message ? (
              <p className={styles.newsletterMsg} role="status">
                {message}
              </p>
            ) : null}
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© ۱۴۰۴ املاک دهدشت. تمامی حقوق محفوظ است.</span>
          <span>خدمات {services.map((s) => s.title).join(" | ")}</span>
        </div>
      </div>
    </footer>
  );
}
