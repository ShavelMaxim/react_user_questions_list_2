import apiClient from "./client";
import type {
  QuestionDetail,
  QuestionsListResponse,
  QuestionFilters,
} from "../types/question";

/**
 * 1. Получить список вопросов с пагинацией (Ответ соответствует первому JSON)
 * @param page Номер страницы
 * @param limit Количество элементов на странице
 */
export const getQuestions = async (
  page = 1,
  limit = 10,
  filters: QuestionFilters = {},
): Promise<QuestionsListResponse> => {
  const response = await apiClient.get<QuestionsListResponse>(
    "/questions/public-questions",
    {
      params: {
        page,
        limit,
        ...filters,
      },
    },
  );
  return response.data;
};

/**
 * 2. Получить детальную информацию о конкретном вопросе по его ID (Ответ соответствует второму JSON)
 * @param id Числовой идентификатор вопроса
 */
export const getQuestionById = async (id: number): Promise<QuestionDetail> => {
  const response = await apiClient.get<QuestionDetail>(
    `/questions/public-questions/${id}`,
  );
  return response.data;
};
