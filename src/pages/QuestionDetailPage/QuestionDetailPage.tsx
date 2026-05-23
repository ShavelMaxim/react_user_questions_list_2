import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getCollectionById } from "../../api/collections";
import { getQuestionById } from "../../api/questions";
import AccessNotice from "../../components/AccessNotice";
import ExpertCard from "../../components/ExpertCard";
import SlideOver from "../../components/SlideOver";
import type { CollectionItem } from "../../types/collection";
import type { QuestionDetail } from "../../types/question";
import {
  canAccessCollection,
  getCollectionAccessLabel,
  getQuestionKeywordLabels,
  getQuestionSkillLabels,
} from "../../utils/collections";
import styles from "./QuestionDetailPage.module.css";
import { marked } from "marked";

export default function QuestionDetailPage() {
  const { collectionId, questionId, id } = useParams<{
    collectionId?: string;
    questionId?: string;
    id?: string;
  }>();
  const navigate = useNavigate();

  const [question, setQuestion] = useState<QuestionDetail | null>(null);
  const [collection, setCollection] = useState<CollectionItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [prevId, setPrevId] = useState<number | null>(null);
  const [nextId, setNextId] = useState<number | null>(null);
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false);

  const resolvedQuestionId = questionId ?? id;

  useEffect(() => {
    async function loadQuestionAndContext() {
      if (!resolvedQuestionId) {
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const questionDataPromise = getQuestionById(Number(resolvedQuestionId));
        const collectionDataPromise = collectionId
          ? getCollectionById(Number(collectionId))
          : Promise.resolve(null);

        const [questionData, collectionData] = await Promise.all([
          questionDataPromise,
          collectionDataPromise,
        ]);

        setQuestion(questionData);
        setCollection(collectionData);

        if (collectionData?.questions) {
          const currentIndex = collectionData.questions.findIndex(
            (item) => item.id === Number(resolvedQuestionId),
          );

          setPrevId(
            currentIndex > 0
              ? collectionData.questions[currentIndex - 1].id
              : null,
          );
          setNextId(
            currentIndex >= 0 &&
              currentIndex < collectionData.questions.length - 1
              ? collectionData.questions[currentIndex + 1].id
              : null,
          );
        } else {
          setPrevId(null);
          setNextId(null);
        }
      } catch (err) {
        console.error("Ошибка детальной страницы вопроса:", err);
        setError("Не удалось загрузить детальный вопрос.");
      } finally {
        setLoading(false);
      }
    }

    loadQuestionAndContext();
  }, [collectionId, resolvedQuestionId]);

  if (loading) {
    return <div className={styles.loadingState}>Загружаем вопрос...</div>;
  }

  if (error) {
    return <div className={styles.errorState}>{error}</div>;
  }

  if (!question) {
    return <div className={styles.errorState}>Вопрос не найден.</div>;
  }

  const hasCollectionContext = Boolean(collectionId && collection);
  const canAccess = collection ? canAccessCollection(collection) : true;
  const accessLabel = collection
    ? getCollectionAccessLabel(collection)
    : "Для всех";
  const skills = getQuestionSkillLabels(question);
  const keywords = getQuestionKeywordLabels(question);
  const codeContainsHtml = /<\/?[a-z][\s\S]*>/i.test(question.code);
  const backHref = collectionId ? `/collections/${collectionId}` : "/questions";

  const renderAnswerContent = () => {
    if (!canAccess) {
      return (
        <AccessNotice
          title="Этот вопрос доступен только участникам коллекции"
          description="Когда у пользователя нет доступа к платной коллекции, мы не показываем развёрнутые ответы и код. После авторизации можно будет открыть материал полностью."
        />
      );
    }

    // Очищаем строку от внешних серверных тегов <p> и </p>, если они приходят,
    // и превращаем Markdown в полноценный HTML
    const cleanShortAnswer = question.shortAnswer.replace(/^<p>|<\/p>$/g, "");
    const cleanLongAnswer = question.longAnswer.replace(/^<p>|<\/p>$/g, "");

    const formattedShortAnswer = marked.parse(cleanShortAnswer);
    const formattedLongAnswer = marked.parse(cleanLongAnswer);

    return (
      <>
        <div className={styles.answerCard}>
          <h2 className={styles.answerTitle}>Краткий ответ</h2>
          <div
            className={styles.answerText}
            dangerouslySetInnerHTML={{ __html: formattedShortAnswer }}
          />
        </div>

        <div className={styles.answerCard}>
          <h2 className={styles.answerTitle}>Развёрнутый ответ</h2>
          <div
            className={styles.answerText}
            dangerouslySetInnerHTML={{ __html: formattedLongAnswer }}
          />
        </div>
      </>
    );
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.topBar}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate(backHref)}
        >
          ← Назад
        </button>
        <button
          type="button"
          className={styles.mobileInfoButton}
          onClick={() => setIsInfoPanelOpen(true)}
        >
          Информация
        </button>
      </div>

      <div className={styles.mainLayout}>
        <section className={styles.contentColumn}>
          <div className={styles.heroCard}>
            <div className={styles.heroContent}>
              <h1 className={styles.title}>{question.title}</h1>
              <p className={styles.description}>{question.description}</p>
            </div>
          </div>

          {hasCollectionContext && (
            <div className={styles.navigationCard}>
              <button
                type="button"
                className={styles.navigationButton}
                disabled={prevId === null}
                onClick={() =>
                  prevId !== null &&
                  navigate(`/collections/${collectionId}/questions/${prevId}`)
                }
              >
                ← Предыдущий
              </button>
              <button
                type="button"
                className={styles.navigationButton}
                disabled={nextId === null}
                onClick={() =>
                  nextId !== null &&
                  navigate(`/collections/${collectionId}/questions/${nextId}`)
                }
              >
                Следующий →
              </button>
            </div>
          )}

          {canAccess && question.code && (
            <div className={styles.codeCard}>
              {codeContainsHtml ? (
                <div dangerouslySetInnerHTML={{ __html: question.code }} />
              ) : (
                <pre className={styles.codeText}>
                  <code>{question.code}</code>
                </pre>
              )}
            </div>
          )}

          <div className={styles.answersList}>{renderAnswerContent()}</div>
        </section>

        <aside className={styles.desktopSidebar}>
          <div className={styles.sidebarCard}>
            <h2 className={styles.sidebarTitle}>Характеристики</h2>
            <div className={styles.metaGroup}>
              <span className={styles.metaLabel}>Сложность</span>
              <span className={styles.metaValue}>{question.complexity}</span>
            </div>
            <div className={styles.metaGroup}>
              <span className={styles.metaLabel}>Рейтинг</span>
              <span className={styles.metaValue}>{question.rate}</span>
            </div>
            <div className={styles.metaGroup}>
              <span className={styles.metaLabel}>Доступ</span>
              <span className={styles.metaValue}>{accessLabel}</span>
            </div>

            {skills.length > 0 && (
              <div className={styles.sidebarSection}>
                <h3 className={styles.sidebarSectionTitle}>Навыки</h3>
                <div className={styles.tags}>
                  {skills.map((skill) => (
                    <span key={skill} className={styles.tag}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {keywords.length > 0 && (
              <div className={styles.sidebarSection}>
                <h3 className={styles.sidebarSectionTitle}>Ключевые слова</h3>
                <div className={styles.keywords}>
                  {keywords.map((keyword) => (
                    <span key={keyword} className={styles.keyword}>
                      #{keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.metaGroup}>
              <span className={styles.metaLabel}>Автор</span>
              <span className={styles.metaValue}>
                {question.createdBy.username}
              </span>
            </div>
          </div>
          <ExpertCard expert={question.createdBy} />
        </aside>
      </div>

      <SlideOver
        isOpen={isInfoPanelOpen}
        onClose={() => setIsInfoPanelOpen(false)}
        title="Информация о вопросе"
      >
        <div className={styles.panelContent}>
          <div className={styles.metaGroup}>
            <span className={styles.metaLabel}>Сложность</span>
            <span className={styles.metaValue}>{question.complexity}</span>
          </div>
          <div className={styles.metaGroup}>
            <span className={styles.metaLabel}>Рейтинг</span>
            <span className={styles.metaValue}>{question.rate}</span>
          </div>
          <div className={styles.metaGroup}>
            <span className={styles.metaLabel}>Доступ</span>
            <span className={styles.metaValue}>{accessLabel}</span>
          </div>
          {skills.length > 0 && (
            <div className={styles.sidebarSection}>
              <h3 className={styles.sidebarSectionTitle}>Навыки</h3>
              <div className={styles.tags}>
                {skills.map((skill) => (
                  <span key={skill} className={styles.tag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {keywords.length > 0 && (
            <div className={styles.sidebarSection}>
              <h3 className={styles.sidebarSectionTitle}>Ключевые слова</h3>
              <div className={styles.keywords}>
                {keywords.map((keyword) => (
                  <span key={keyword} className={styles.keyword}>
                    #{keyword}
                  </span>
                ))}
              </div>
            </div>
          )}
          <ExpertCard expert={question.createdBy} />
        </div>
      </SlideOver>
    </div>
  );
}
