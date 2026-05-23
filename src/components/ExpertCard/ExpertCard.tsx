import type { Creator } from "../../types/interview";
import styles from "./ExpertCard.module.css";

interface ExpertCardProps {
  expert: Creator;
}

export default function ExpertCard({ expert }: ExpertCardProps) {
  // Пытаемся собрать полное имя, если бэкенд заполнил firstName и lastName
  const hasFullName = expert.firstName || expert.lastName;
  const displayName = hasFullName
    ? `${expert.firstName || ""} ${expert.lastName || ""}`.trim()
    : expert.username;

  // Генерируем инициалы для аватарки-заглушки
  const getInitials = () => {
    if (expert.firstName && expert.lastName) {
      return `${expert.firstName[0]}${expert.lastName[0]}`.toUpperCase();
    }
    return expert.username.substring(0, 2).toUpperCase();
  };

  return (
    <div className={styles.expertCard}>
      {/* 1. КРУГЛАЯ АВАТАРКА */}
      <div className={styles.avatar}>
        {expert.avatarSrc ? (
          <img
            src={expert.avatarSrc}
            alt={displayName}
            className={styles.avatarImage}
          />
        ) : (
          // Если картинки на сервере нет, рендерим буквы с идеальным CSS-центром
          <span>{getInitials()}</span>
        )}
      </div>

      {/* 2. ТЕКСТОВАЯ ИНФОРМАЦИЯ */}
      <div className={styles.meta}>
        <div className={styles.name}>{displayName}</div>
        <div className={styles.role}>
          {expert.role || "Senior Expert / Проверил ответ"}
        </div>
      </div>
    </div>
  );
}
