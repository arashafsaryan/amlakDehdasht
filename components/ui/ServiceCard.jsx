import Link from "next/link";
import Icon from "./Icon";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({ service, index = 0, detailed = false }) {
  return (
    <article className={`glassPanel ${styles.card} ${styles[`tone${index % 4}`]}`}>
      <div className={styles.iconWrap}>
        <Icon name={service.icon} />
      </div>
      <h3>{service.title}</h3>
      <p className={styles.text}>{detailed ? service.description : service.short}</p>

      {detailed ? (
        <ul className={styles.points}>
          {service.points.map((point) => (
            <li key={point}>
              <Icon name="check" />
              {point}
            </li>
          ))}
        </ul>
      ) : null}

      <Link href={detailed ? "/contact" : `/services#${service.slug}`} className={styles.link}>
        {detailed ? "درخواست مشاوره" : "جزئیات خدمات"}
        <Icon name="arrow-left" />
      </Link>
    </article>
  );
}
