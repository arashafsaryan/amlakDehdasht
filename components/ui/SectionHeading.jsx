import Icon from "./Icon";
import styles from "./SectionHeading.module.css";

export default function SectionHeading({ eyebrow, icon = "sparkles", title, text, align = "center" }) {
  return (
    <div className={`${styles.heading} ${align === "start" ? styles.start : ""}`}>
      {eyebrow ? (
        <span className={styles.pill}>
          <Icon name={icon} />
          {eyebrow}
        </span>
      ) : null}
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}
