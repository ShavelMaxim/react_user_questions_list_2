import apiClient from "./client";
import type { InterviewsResponse } from "../types/interview";

// Функция получает список собеседований.
// Профессионалы сразу закладывают пагинацию через аргументы (page, limit)
export const getInterviews = async (
  page = 1,
  limit = 10,
): Promise<InterviewsResponse> => {
  const response = await apiClient.get<InterviewsResponse>("/interviews", {
    params: {
      page,
      limit,
    },
  });
  return response.data;
};
