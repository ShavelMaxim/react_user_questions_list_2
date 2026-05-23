import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getCollectionById } from "../../api/collections";
import AccessNotice from "../../components/AccessNotice";
import AccordionQuestion from "../../components/AccordionQuestion";
import SlideOver from "../../components/SlideOver";
import type { CollectionItem } from "../../types/collection";
import {
  canAccessCollection,
  getCollectionAccessLabel,
  getCollectionImage,
  getCollectionKeywordLabels,
  getCollectionPrimaryCompany,
  getCollectionQuestionCount,
  getCollectionSpecializationLabels,
} from "../../utils/collections";
import styles from "./CollectionDetailPage.module.css";

export default function CollectionDetailPage() {
  const { collectionId } = useParams<{ collectionId: string }>();
  const navigate = useNavigate();

  const [collection, setCollection] = useState<CollectionItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeQuestionId, setActiveQuestionId] = useState<number | null>(null);
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false);

  useEffect(() => {
    async function loadCollectionData() {
      if (!collectionId) {
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await getCollectionById(Number(collectionId));
        setCollection(data);
      } catch (err) {
        console.error("Ошибка загрузки коллекции:", err);
        setError("Не удалось загрузить подробную информацию о коллекции.");
      } finally {
        setLoading(false);
      }
    }

    loadCollectionData();
  }, [collectionId]);

  if (loading) {
    return <div className={styles.loadingState}>Загружаем коллекцию...</div>;
  }

  if (error) {
    return <div className={styles.errorState}>{error}</div>;
  }

  if (!collection) {
    return <div className={styles.errorState}>Коллекция не найдена.</div>;
  }

  const company = getCollectionPrimaryCompany(collection);
  const imageSrc = getCollectionImage(collection);
  const accessLabel = getCollectionAccessLabel(collection);
  const questionCount = getCollectionQuestionCount(collection);
  const specializations = getCollectionSpecializationLabels(collection);
  const keywords = getCollectionKeywordLabels(collection);
  const canAccess = canAccessCollection(collection);

  return (
    <div className={styles.pageContainer}>
      <div className={styles.topBar}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => navigate("/collections")}
        >
          ← Назад к коллекциям
        </button>
        <button
          type="button"
          className={styles.mobileInfoButton}
          onClick={() => setIsInfoPanelOpen(true)}
        >
          О коллекции
        </button>
      </div>

      <section className={styles.heroCard}>
        <div className={styles.heroImage}>
          {imageSrc ? (
            <img src={imageSrc} alt={collection.title} className={styles.image} />
          ) : (
            <span className={styles.imagePlaceholder}>
              {company?.title ?? "YeaHub"}
            </span>
          )}
        </div>
        <div className={styles.heroContent}>
          {specializations.length > 0 && (
            <div className={styles.tags}>
              {specializations.map((item) => (
                <span key={item} className={styles.tag}>
                  {item}
                </span>
              ))}
            </div>
          )}
          <h1 className={styles.title}>{collection.title}</h1>
          <p className={styles.description}>{collection.description}</p>
          <div className={styles.metaRow}>
            <span className={styles.metaPill}>{accessLabel}</span>
            <span className={styles.metaPill}>{questionCount} вопросов</span>
            {company && <span className={styles.metaPill}>{company.title}</span>}
          </div>
        </div>
      </section>

      <div className={styles.mainLayout}>
        <section className={styles.contentCard}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Вопросы внутри коллекции</h2>
            <span className={styles.sectionCaption}>
              {questionCount} материалов
            </span>
          </div>
          <hr className={styles.divider} />

          {!canAccess ? (
            <AccessNotice
              title="Эта коллекция доступна только участникам"
              description="Подробную информацию о коллекции мы показываем всем, но вопросы и развёрнутые ответы доступны только после авторизации участника."
            />
          ) : questionCount === 0 ? (
            <div className={styles.emptyState}>В этой коллекции пока нет вопросов.</div>
          ) : (
            <ul className={styles.accordionList}>
              {collection.questions?.map((question) => (
                <AccordionQuestion
                  key={question.id}
                  question={question}
                  isOpen={activeQuestionId === question.id}
                  onToggle={() =>
                    setActiveQuestionId((currentId) =>
                      currentId === question.id ? null : question.id,
                    )
                  }
                  onMoreClick={(id) =>
                    navigate(`/collections/${collection.id}/questions/${id}`)
                  }
                />
              ))}
            </ul>
          )}
        </section>

        <aside className={styles.desktopSidebar}>
          <div className={styles.sidebarCard}>
            <h3 className={styles.sidebarTitle}>Информация о коллекции</h3>
            <dl className={styles.metaList}>
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>Доступ</dt>
                <dd className={styles.metaValue}>{accessLabel}</dd>
              </div>
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>Вопросов</dt>
                <dd className={styles.metaValue}>{questionCount}</dd>
              </div>
              {company && (
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Компания</dt>
                  <dd className={styles.metaValue}>{company.title}</dd>
                </div>
              )}
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>Автор</dt>
                <dd className={styles.metaValue}>{collection.createdBy.username}</dd>
              </div>
            </dl>

            {keywords.length > 0 && (
              <div className={styles.sidebarSection}>
                <h4 className={styles.sidebarSectionTitle}>Ключевые слова</h4>
                <div className={styles.keywords}>
                  {keywords.map((keyword) => (
                    <span key={keyword} className={styles.keyword}>
                      #{keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      <SlideOver
        isOpen={isInfoPanelOpen}
        onClose={() => setIsInfoPanelOpen(false)}
        title="Информация о коллекции"
      >
        <div className={styles.panelContent}>
          <div className={styles.panelGroup}>
            <span className={styles.panelLabel}>Доступ</span>
            <span className={styles.panelValue}>{accessLabel}</span>
          </div>
          <div className={styles.panelGroup}>
            <span className={styles.panelLabel}>Вопросов</span>
            <span className={styles.panelValue}>{questionCount}</span>
          </div>
          {company && (
            <div className={styles.panelGroup}>
              <span className={styles.panelLabel}>Компания</span>
              <span className={styles.panelValue}>{company.title}</span>
            </div>
          )}
          <div className={styles.panelGroup}>
            <span className={styles.panelLabel}>Автор</span>
            <span className={styles.panelValue}>{collection.createdBy.username}</span>
          </div>
          {keywords.length > 0 && (
            <div className={styles.panelGroup}>
              <span className={styles.panelLabel}>Ключевые слова</span>
              <div className={styles.keywords}>
                {keywords.map((keyword) => (
                  <span key={keyword} className={styles.keyword}>
                    #{keyword}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </SlideOver>
    </div>
  );
}
