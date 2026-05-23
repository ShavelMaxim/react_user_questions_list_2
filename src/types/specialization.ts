// Импортируем созданный на прошлом шаге интерфейс автора и обертку ответа
import type { Creator, ApiResponse } from "./interview";

// 1. Описываем саму сущность (Категория/Технология)
export interface SpecializationItem {
  id: number;
  title: string;
  slug: string; // Новое уникальное поле для URL-адресов
  description: string;
  imageSrc: string;
  createdAt: string;
  updatedAt: string;
  createdBy: Creator; // Переиспользуем автора, структура полностью совпадает
}

export interface SpecializationFilters {
  page?: number;
  limit?: number;
  authorId?: string;
  title?: string;
}

// 2. Финальный тип ответа сервера для этого эндпоинта
// Мы просто передаем CategoryItem внутрь нашей универсальной ApiResponse
export type SpecializationResponse = ApiResponse<SpecializationItem>;
