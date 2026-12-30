import Icon from "./Icon";
import { steps } from "@/lib/data";
import { faNumber } from "@/lib/format";
import styles from "./Steps.module.css";

export default function Steps() {
  return (
    <div className={styles.grid}>
      {steps.map((step, index) => (
        <article key={step.title} className={`glassPanel ${styles.card}`}>
          <div className={styles.number}>
            <span className={styles.step}>{faNumber(index + 1)}</span>
            <Icon name={step.icon} />
          </div>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </article>
      ))}
    </div>
  );
}
