"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import { useApp } from "@/components/providers/AppContext";
import { SITE } from "@/lib/data";
import styles from "./Header.module.css";

const NAV = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/listings", label: "آگهی‌ها" },
  { href: "/services", label: "خدمات ما" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

const toFaDigits = (value) => String(value || "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const { user, logout, openAuth, openAddListing } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the account menu on route change.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Account menu: outside click + ESC.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onMouseDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleLoginClick = () => {
    if (user) setMenuOpen((prev) => !prev);
    else openAuth("login");
  };

  const handleAddListing = () => {
    setMenuOpen(false);
    openAddListing();
  };

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.topbar}>
        <div className={`container ${styles.topInner}`}>
          <div className={styles.topInfo}>
            <a href={SITE.phoneHref}>
              <Icon name="phone" />
              {SITE.phone}
            </a>
            <span>
              <Icon name="clock" />
              {SITE.hours}
            </span>
          </div>
          <span className={styles.topNote}>
            <Icon name="pin" />
            دهدشت، بلوار شهید مطهری — مشاوره بازدید رایگان
          </span>
        </div>
      </div>

      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav className={styles.nav} aria-label="منوی اصلی">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${isActive(pathname, item.href) ? styles.navLinkActive : ""}`}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions} ref={menuRef}>
          <button
            type="button"
            className={`primaryBtn ${styles.btnListing}`}
            onClick={handleAddListing}
            aria-label="ثبت آگهی ملک"
          >
            <Icon name="plus" />
            <span>ثبت آگهی ملک</span>
          </button>

          <button
            type="button"
            className={`glassBtn ${styles.btnLogin}`}
            onClick={handleLoginClick}
            aria-expanded={user ? menuOpen : undefined}
            aria-haspopup={user ? "menu" : undefined}
          >
            <Icon name="user" />
            <span>{user ? user.name.split(" ")[0] : "ورود / ثبت نام"}</span>
          </button>

          {user && menuOpen ? (
            <div className={styles.accountMenu} role="menu">
              <strong>{user.name}</strong>
              <small>{toFaDigits(user.phone)}</small>
              <button type="button" className={styles.menuBtn} onClick={handleLogout} role="menuitem">
                <Icon name="logout" />
                خروج از حساب
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
