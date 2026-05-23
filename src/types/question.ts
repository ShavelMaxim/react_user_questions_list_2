import type { Creator, ApiResponse } from "./interview";
import type { SpecializationItem } from "./specialization";

// 1. Описываем навык (Skill), так как структура простая и совпадает с другими сущностями
export interface QuestionSkill {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  createdAt: string;
  updatedAt: string;
}

// 2. Описываем тему (Topic)
export interface QuestionTopic {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  createdAt: string;
  updatedAt: string;
}

// 3. Литеральный тип для статуса (профессионалы не пишут string, если статусы фиксированы)
export type QuestionStatus = "public" | "draft" | "private"; // расширяйте по мере появления новых статусов в API

// 4. Финальный интерфейс самого Вопроса
export interface QuestionDetail {
  id: number;
  title: string;
  slug: string;
  description: string;
  code: string; // Строка с HTML-кодом для подсветки синтаксиса
  imageSrc: string;
  keywords: string[];
  longAnswer: string;
  shortAnswer: string;
  status: QuestionStatus;
  rate: number; // Оценка/рейтинг вопроса (например, от 1 до 5)
  complexity: number; // Сложность вопроса
  createdById: string;
  updatedById: string;
  createdAt: string;
  updatedAt: string;

  // Сложные вложенные объекты и массивы:
  createdBy: Creator;
  updatedBy: Creator;
  questionSpecializations: SpecializationItem[]; // Полностью переиспользуем структуру из прошлого шага!
  questionSkills: QuestionSkill[];
  questionTopics: QuestionTopic[];
}

export interface QuestionFilters {
  page?: number;
  limit?: number;
  title?: string;
  titleOrDescription?: string;
  skills?: string; // Строка через запятую: "1,2,3"
  skillFilterMode?: "ALL" | "ANY";
  topics?: string; // Строка через запятую
  complexity?: string; // Строка через запятую: "3,4"
  collection?: number;
  rate?: string; // Строка через запятую: "1,4,5"
  keywords?: string; // Строка через запятую: "node.js,typescript"
  specializationId?: number;
  specializationSlug?: string;
  createdAtFrom?: string; // YYYY-MM-DD
  createdAtTo?: string;
  order?: "ASC" | "DESC";
}

// Тип ответа сервера для пагинированного списка вопросов (первый JSON)
export type QuestionsListResponse = ApiResponse<QuestionDetail>;

// Для одиночного вопроса (второй JSON) новым типом выступает сам QuestionDetail
