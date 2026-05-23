import type { QuestionDetail } from "../../types/question";
import styles from "./QuestionCard.module.css";

interface QuestionCardProps {
  question: QuestionDetail;
  onViewDetail: (id: number) => void;
}

export default function QuestionCard({
  question,
  onViewDetail,
}: QuestionCardProps) {
  const formattedDate = new Date(question.createdAt).toLocaleDateString(
    "ru-RU",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  return (
    <div className={styles.questionCard}>
      {/* Шапка карточки */}
      <div className={styles.cardHeader}>
        <div className={styles.tagsContainer}>
          {question.keywords.map((tag, index) => (
            <span key={index} className={styles.tagBadge}>
              {tag}
            </span>
          ))}
          <span className={styles.complexityBadge}>
            Сложность: {question.complexity}/5
          </span>
        </div>
        <span className={styles.dateLabel}>{formattedDate}</span>
      </div>

      {/* Тело карточки */}
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{question.title}</h3>
        <p className={styles.cardDescription}>{question.description}</p>
      </div>

      {/* Подвал карточки */}
      <div className={styles.cardFooter}>
        <div className={styles.authorInfo}>
          Автор:{" "}
          <span className={styles.authorName}>
            {question.createdBy.username}
          </span>
        </div>
        <button
          className={styles.moreButton}
          onClick={() => onViewDetail(question.id)}
        >
          Развернуть ответ
        </button>
      </div>
    </div>
  );
}
