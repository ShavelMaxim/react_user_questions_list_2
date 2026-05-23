import apiClient from "./client";
import type {
  CollectionItem,
  CollectionsResponse,
  CollectionFilters,
} from "../types/collection";

/**
 * Получить список публичных коллекций с фильтрами
 */
export const getPublicCollections = async (
  filters: CollectionFilters = {},
): Promise<CollectionsResponse> => {
  const response = await apiClient.get<CollectionsResponse>(
    "/collections/public",
    {
      params: {
        page: 1,
        limit: 10,
        ...filters,
      },
    },
  );
  return response.data;
};

/**
 * Получить конкретную публичную коллекцию со всеми ее вопросами по ID
 */
export const getCollectionById = async (
  id: number,
): Promise<CollectionItem> => {
  const response = await apiClient.get<CollectionItem>(
    `/collections/${id}/public`,
  );
  return response.data;
};
