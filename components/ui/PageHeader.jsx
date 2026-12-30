import Link from "next/link";
import Icon from "./Icon";
import styles from "./PageHeader.module.css";

export default function PageHeader({ eyebrow, icon = "sparkles", title, text, breadcrumb = [] }) {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <nav aria-label="مسیر صفحه" className={styles.crumbs}>
          <Link href="/">صفحه اصلی</Link>
          {breadcrumb.map((item) => (
            <span key={item.label} className={styles.crumb}>
              <Icon name="chevron-left" />
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span className={styles.current} aria-current="page">
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {eyebrow ? (
          <span className={styles.pill}>
            <Icon name={icon} />
            {eyebrow}
          </span>
        ) : null}

        <h1 className={styles.title}>{title}</h1>
        {text ? <p className={styles.text}>{text}</p> : null}
      </div>
    </section>
  );
}
