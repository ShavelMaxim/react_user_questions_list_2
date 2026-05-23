// Автор публикации
export interface Creator {
  id: string;
  username: string;
  firstName?: string; // Добавляем опциональные поля для красивого UI эксперта
  lastName?: string;
  avatarSrc?: string | null;
  role?: string; // Например, "Senior Frontend Developer"
}

// Компания
export interface Company {
  id: string;
  title: string;
  legalName: string;
  description: string;
  imageSrc: string;
  inn: string;
  kpp: string;
  createdAt: string;
  updatedAt: string;
  createdBy: Creator;
}

// Специализация (например, Java, Blockchain)
export interface Specialization {
  id: number;
  title: string;
  description: string;
  imageSrc: string | null; // В JSON пришел null, учитываем это
  createdAt: string;
  updatedAt: string;
}

// Карточка собеседования (Элемент массива data)
export interface InterviewItem {
  id: number;
  title: string;
  description: string;
  imageSrc: string;
  createdAt: string;
  updatedAt: string;
  createdBy: Creator;
  isFree: boolean;
  keywords: string[];
  company: Company;
  questionsCount: number;
  tasksCount: number;
  specializations: Specialization[];
}

// Глобальный ответ от сервера с пагинацией (Универсальная обертка)
export interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// Финальный тип для вашего конкретного эндпоинта
export type InterviewsResponse = ApiResponse<InterviewItem>;
