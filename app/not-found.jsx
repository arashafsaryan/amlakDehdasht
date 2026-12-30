import Link from "next/link";
import Icon from "@/components/ui/Icon";
import styles from "./not-found.module.css";

export const metadata = {
  title: "صفحه پیدا نشد",
};

export default function NotFound() {
  return (
    <div className={`container ${styles.wrap}`}>
      <div className={`glassPanel ${styles.box}`}>
        <div className={styles.code}>۴۰۴</div>
        <h1>صفحه موردنظر پیدا نشد</h1>
        <p>
          ممکن است آدرس اشتباه باشد یا این آگهی حذف شده باشد. از طریق دکمه‌های زیر ادامه دهید.
        </p>
        <div className={styles.actions}>
          <Link href="/" className="primaryBtn">
            <Icon name="home" />
            صفحه اصلی
          </Link>
          <Link href="/listings" className="glassBtn">
            مشاهده آگهی‌ها
          </Link>
        </div>
      </div>
    </div>
  );
}
