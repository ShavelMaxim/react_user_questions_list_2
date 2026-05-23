import type { QuestionDetail } from "../../types/question";
import styles from "./AccordionQuestion.module.css";

interface AccordionQuestionProps {
  question: QuestionDetail;
  isOpen: boolean;
  onToggle: () => void;
  onMoreClick: (id: number) => void;
}

export default function AccordionQuestion({
  question,
  isOpen,
  onToggle,
  onMoreClick,
}: AccordionQuestionProps) {
  const codeContainsHtml = /<\/?[a-z][\s\S]*>/i.test(question.code);

  return (
    <li className={styles.accordionItem}>
      <button
        type="button"
        className={styles.accordionHeader}
        onClick={onToggle}
      >
        <div className={styles.questionTitle}>{question.title}</div>
        <span className={`${styles.arrow} ${isOpen ? styles.arrowOpen : ""}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div className={styles.accordionContent}>
          <p className={styles.questionDescription}>{question.description}</p>

          {question.code && (
            <div className={styles.codeBlock}>
              {codeContainsHtml ? (
                <div dangerouslySetInnerHTML={{ __html: question.code }} />
              ) : (
                <pre className={styles.codeText}>
                  <code>{question.code}</code>
                </pre>
              )}
            </div>
          )}

          <div className={styles.shortAnswerBlock}>
            <strong className={styles.shortAnswerTitle}>Краткий ответ:</strong>
            <p className={styles.shortAnswerText}>{question.shortAnswer}</p>
          </div>

          <button
            type="button"
            className={styles.moreButton}
            onClick={() => onMoreClick(question.id)}
          >
            Подробнее →
          </button>
        </div>
      )}
    </li>
  );
}
