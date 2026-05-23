import type { CollectionFilters } from "../../types/collection";
import type { CollectionFilterOptions } from "../../utils/collections";
import {
  isFilterValueActive,
  toggleFilterValue,
} from "../../utils/collections";
import styles from "./CollectionFiltersPanel.module.css";

interface CollectionFiltersPanelProps {
  filters: CollectionFilters;
  options: CollectionFilterOptions;
  onFiltersChange: (nextFilters: CollectionFilters) => void;
}

function hasActiveFilters(filters: CollectionFilters): boolean {
  return Boolean(
    filters.titleOrDescriptionSearch ||
      filters.specializations ||
      filters.companies ||
      typeof filters.isFree === "boolean",
  );
}

export default function CollectionFiltersPanel({
  filters,
  options,
  onFiltersChange,
}: CollectionFiltersPanelProps) {
  const updateFilters = (nextFilters: Partial<CollectionFilters>) => {
    onFiltersChange({
      ...filters,
      ...nextFilters,
      page: 1,
    });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.searchBlock}>
        <label className={styles.searchLabel} htmlFor="collection-search">
          Поиск
        </label>
        <input
          id="collection-search"
          className={styles.searchInput}
          type="text"
          placeholder="Введите запрос..."
          value={filters.titleOrDescriptionSearch ?? ""}
          onChange={(event) =>
            updateFilters({
              titleOrDescriptionSearch: event.target.value,
            })
          }
        />
      </div>

      {options.specializations.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Специализация</h3>
          <div className={styles.chips}>
            {options.specializations.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`${styles.chip} ${
                  isFilterValueActive(filters.specializations, option.value)
                    ? styles.chipActive
                    : ""
                }`}
                onClick={() =>
                  updateFilters({
                    specializations: toggleFilterValue(
                      filters.specializations,
                      option.value,
                    ),
                  })
                }
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {options.companies.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Компания</h3>
          <div className={styles.chips}>
            {options.companies.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`${styles.chip} ${
                  isFilterValueActive(filters.companies, option.value)
                    ? styles.chipActive
                    : ""
                }`}
                onClick={() =>
                  updateFilters({
                    companies: toggleFilterValue(
                      filters.companies,
                      option.value,
                    ),
                  })
                }
              >
                {option.label}
              </button>
            ))}
          </div>
        </section>
      )}

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Доступ</h3>
        <div className={styles.chips}>
          <button
            type="button"
            className={`${styles.chip} ${
              filters.isFree === false ? styles.chipActive : ""
            }`}
            onClick={() =>
              updateFilters({
                isFree: filters.isFree === false ? undefined : false,
              })
            }
          >
            Для участников
          </button>
          <button
            type="button"
            className={`${styles.chip} ${
              filters.isFree === true ? styles.chipActive : ""
            }`}
            onClick={() =>
              updateFilters({
                isFree: filters.isFree === true ? undefined : true,
              })
            }
          >
            Для всех
          </button>
        </div>
      </section>

      {hasActiveFilters(filters) && (
        <button
          type="button"
          className={styles.resetButton}
          onClick={() =>
            onFiltersChange({
              page: 1,
              limit: filters.limit ?? 10,
              titleOrDescriptionSearch: "",
            })
          }
        >
          Сбросить фильтры
        </button>
      )}
    </div>
  );
}
