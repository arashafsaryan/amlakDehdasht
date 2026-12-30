import Link from "next/link";
import Icon from "./Icon";
import styles from "./CtaBanner.module.css";

export default function CtaBanner({ title, text, primary, secondary }) {
  return (
    <div className="container">
      <div className={styles.banner}>
        <div className={styles.content}>
          <h2>{title}</h2>
          {text ? <p>{text}</p> : null}
        </div>
        <div className={styles.actions}>
          {primary ? (
            <Link href={primary.href} className={`primaryBtn ${styles.primary}`}>
              {primary.label}
              <Icon name={primary.icon || "arrow-left"} />
            </Link>
          ) : null}
          {secondary ? (
            <Link href={secondary.href} className={`glassBtn ${styles.secondary}`}>
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
