import type { CollectionItem } from "../../types/collection";
import qestionMinimalistic from "../../../public/assets/question-minimalistic.png";
import starsMinimalistic from "../../../public/assets/stars-minimalistic-2.png";
import {
  getCollectionAccessLabel,
  getCollectionImage,
  getCollectionKeywordLabels,
  getCollectionPrimaryCompany,
  getCollectionQuestionCount,
  getCollectionSpecializationLabels,
} from "../../utils/collections";
import styles from "./CollectionCard.module.css";

interface CollectionCardProps {
  collection: CollectionItem;
  onClick: (id: number) => void;
}

export default function CollectionCard({
  collection,
  onClick,
}: CollectionCardProps) {
  const mainCompany = getCollectionPrimaryCompany(collection);
  const imageSrc = getCollectionImage(collection);
  const specializations = getCollectionSpecializationLabels(collection);
  const keywords = getCollectionKeywordLabels(collection);
  const accessLabel = getCollectionAccessLabel(collection);
  const questionCount = getCollectionQuestionCount(collection);

  return (
    <li>
      <button
        type="button"
        className={styles.collectionCard}
        onClick={() => onClick(collection.id)}
      >
        <div className={styles.collectionIcon}>
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={collection.title}
              className={styles.cardImage}
            />
          ) : (
            <span className={styles.iconPlaceholder}>
              {mainCompany ? mainCompany.title : "YeaHub"}
            </span>
          )}
        </div>

        <div className={styles.info}>
          {specializations.length > 0 && (
            <div className={styles.specializationNav}>
              {specializations[0].split(" ").map((specialization) => (
                <span
                  key={specialization}
                  className={styles.specializationLink}
                >
                  {specialization}
                </span>
              ))}
            </div>
          )}

          <div className={styles.infoQuestion}>{collection.title}</div>

          <div className={styles.infoLinks}>
            <div className={styles.infoLink}>
              <span className={styles.metaIcon}>
                {collection.isFree ? (
                  <img src={starsMinimalistic} alt="Stars" />
                ) : (
                  ""
                )}
              </span>
              <span className={styles.metaValueAccent}>{accessLabel}</span>
            </div>
            <div className={styles.infoLink}>
              <span className={styles.metaIcon}>
                {questionCount > 0 && (
                  <img src={qestionMinimalistic} alt="Question" />
                )}
              </span>
              <span className={styles.metaValueAccent}>
                {questionCount ? `${questionCount} вопросов` : ""}
              </span>
            </div>
          </div>

          {keywords.length > 0 && (
            <div className={styles.profileLinks}>
              {keywords.map((keyword) => (
                <span key={keyword} className={styles.profileLink}>
                  {keyword}
                </span>
              ))}
            </div>
          )}
        </div>
      </button>
    </li>
  );
}
