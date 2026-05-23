import type { Creator, Company, ApiResponse } from "./interview";
import type { SpecializationItem } from "./specialization";
import type { QuestionDetail } from "./question";

// 1. Интерфейс самой Коллекции
export interface CollectionItem {
  id: number;
  title: string;
  description: string;
  imageSrc: string | null;
  isFree: boolean;
  keywords: string[];
  createdAt: string;
  updatedAt: string;
  createdById: string;

  // Вложенные сущности (на основе параметров фильтрации)
  createdBy: Creator;
  companies?: Company[]; // Коллекция может быть привязана к компаниям
  specializations?: SpecializationItem[]; // И к направлениям
  questions?: QuestionDetail[]; // Список вопросов внутри коллекции
}

// 2. Тип ответа для списка публичных коллекций
export type CollectionsResponse = ApiResponse<CollectionItem>;

// 3. Интерфейс для параметров фильтрации (Query-параметров) списка коллекций
export interface CollectionFilters {
  page?: number;
  limit?: number;
  titleOrDescriptionSearch?: string;
  specializations?: string; // Строка через запятую, например: "3,4"
  keywords?: string; // Например: "node.js,typescript"
  isFree?: boolean;
  companies?: string; // ID компаний через запятую
  authorId?: string;
  createdAtFrom?: string; // Формат YYYY-MM-DD
  createdAtTo?: string;
}
