import apiClient from "./client";
import type {
  SpecializationResponse,
  SpecializationFilters,
} from "../types/specialization";

// Функция получения списка категорий/технологий
export const getSpecializations = async (
  page = 1,
  limit = 10,
  filters: SpecializationFilters = {},
): Promise<SpecializationResponse> => {
  const response = await apiClient.get<SpecializationResponse>(
    "/specializations",
    {
      // или ваш эндпоинт, например '/specializations'
      params: {
        page,
        limit,
        ...filters,
      },
    },
  );
  return response.data;
};
