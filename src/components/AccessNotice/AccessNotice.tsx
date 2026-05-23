import styles from "./AccessNotice.module.css";

interface AccessNoticeProps {
  title: string;
  description: string;
}

export default function AccessNotice({
  title,
  description,
}: AccessNoticeProps) {
  return (
    <section className={styles.notice}>
      <div className={styles.icon}>🔒</div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </section>
  );
}
