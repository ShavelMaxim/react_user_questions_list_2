import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getQuestions } from "../../api/questions";
import type { QuestionDetail } from "../../types/question";
import QuestionCard from "../../components/QuestionCard";
import styles from "./QuestionsPage.module.css";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<QuestionDetail[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        const response = await getQuestions();
        setQuestions(response.data);
      } catch (err) {
        console.error("Ошибка при получении вопросов:", err);
        setError("Не удалось загрузить базу вопросов. Проверьте подключение.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading)
    return (
      <div className={styles.loadingState}>
        Получение списка вопросов с сервера YeaHub...
      </div>
    );
  if (error) return <div className={styles.errorState}>{error}</div>;

  return (
    <div className={styles.pageContainer}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>База вопросов</h1>
        <p className={styles.pageDescription}>
          Актуальные вопросы с реальных собеседований, проверенные комьюнити.
        </p>
      </div>

      <div className={styles.questionsList}>
        {questions.length === 0 ? (
          <p className={styles.pageDescription}>Вопросов пока нет.</p>
        ) : (
          questions.map((item) => (
            <QuestionCard
              key={item.id}
              question={item}
              // Прямой переход на детальную страницу вопроса вне контекста коллекции
              onViewDetail={(id) => navigate(`/questions/${id}`)}
            />
          ))
        )}
      </div>
    </div>
  );
}
