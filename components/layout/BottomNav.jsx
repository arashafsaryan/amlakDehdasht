"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";
import styles from "./BottomNav.module.css";

const ITEMS = [
  { href: "/", label: "خانه", icon: "home" },
  { href: "/listings", label: "آگهی‌ها", icon: "building" },
  { href: "/services", label: "خدمات", icon: "layers" },
  { href: "/about", label: "درباره ما", icon: "users" },
  { href: "/contact", label: "تماس", icon: "headset" },
];

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="منوی اصلی موبایل و تبلت">
      {ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.item} ${active ? styles.active : ""}`}
            aria-current={active ? "page" : undefined}
          >
            <Icon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
