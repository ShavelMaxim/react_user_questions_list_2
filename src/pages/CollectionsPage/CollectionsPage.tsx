import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getPublicCollections } from "../../api/collections";
import CollectionCard from "../../components/CollectionCard";
import CollectionFiltersPanel from "../../components/CollectionFiltersPanel";
import FilterModal from "../../components/FilterModal";
import type { CollectionItem, CollectionFilters } from "../../types/collection";
import {
  extractCollectionFilterOptions,
  type CollectionFilterOptions,
} from "../../utils/collections";
import { buildPagination } from "../../utils/pagination";
import styles from "./CollectionsPage.module.css";

export default function CollectionsPage() {
  const navigate = useNavigate();

  const [collections, setCollections] = useState<CollectionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [total, setTotal] = useState(0);
  const [filterOptions, setFilterOptions] = useState<CollectionFilterOptions>({
    specializations: [],
    companies: [],
  });
  const [filters, setFilters] = useState<CollectionFilters>({
    page: 1,
    limit: 10,
    titleOrDescriptionSearch: "",
  });

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        const response = await getPublicCollections(filters);
        setCollections(response.data);
        setTotal(response.total);
        setFilterOptions(extractCollectionFilterOptions(response.data));
      } catch (err) {
        console.error("Ошибка при получении коллекций:", err);
        setError(
          "Не удалось загрузить список коллекций. Попробуйте обновить страницу.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [filters]);

  const currentPage = filters.page ?? 1;
  const pageSize = filters.limit ?? 10;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paginationItems = buildPagination(currentPage, totalPages);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) {
      return;
    }

    setFilters((currentFilters) => ({
      ...currentFilters,
      page,
    }));
  };

  return (
    <div className={styles.pageContainer}>
      {loading && (
        <div className={styles.loadingState}>
          Загружаем каталог коллекций...
        </div>
      )}
      {error && <div className={styles.errorState}>{error}</div>}

      {!loading && !error && (
        <>
          {collections.length === 0 ? (
            <div className={styles.emptyState}>
              По текущим фильтрам коллекции не найдены.
            </div>
          ) : (
            <div className={styles.mainLayout}>
              <div className={styles.collectionWrapper}>
                <div className={styles.collectionHeader}>
                  <h2 className={styles.collectionTitle}>Коллекции</h2>
                  <button
                    type="button"
                    className={styles.filterMenu}
                    onClick={() => setIsFilterModalOpen(true)}
                  >
                    Фильтры
                  </button>
                </div>
                <ul className={styles.collectionList}>
                  {collections.map((item) => (
                    <CollectionCard
                      key={item.id}
                      collection={item}
                      onClick={(id) => navigate(`/collections/${id}`)}
                    />
                  ))}
                </ul>
                <div
                  className={styles.pagination}
                  aria-label="Пагинация коллекций"
                >
                  <button
                    type="button"
                    className={styles.paginationArrow}
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    ←
                  </button>
                  <ul className={styles.paginationList}>
                    {paginationItems.map((item, index) => (
                      <li key={`${item}-${index}`}>
                        {item === "ellipsis" ? (
                          <span className={styles.paginationDots}>…</span>
                        ) : (
                          <button
                            type="button"
                            className={`${styles.paginationItem} ${
                              item === currentPage
                                ? styles.paginationItemActive
                                : ""
                            }`}
                            onClick={() => handlePageChange(item)}
                          >
                            {item}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={styles.paginationArrow}
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    →
                  </button>
                </div>
              </div>
              <aside className={styles.desktopSidebar}>
                <div className={styles.sidebarCard}>
                  <h3 className={styles.sidebarTitle}>Фильтры</h3>
                  <CollectionFiltersPanel
                    filters={filters}
                    options={filterOptions}
                    onFiltersChange={setFilters}
                  />
                </div>
              </aside>
            </div>
          )}
        </>
      )}

      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        filters={filters}
        options={filterOptions}
        onFiltersChange={setFilters}
      />
    </div>
  );
}
