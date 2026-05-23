import CollectionFiltersPanel from "../CollectionFiltersPanel";
import SlideOver from "../SlideOver";
import type { CollectionFilters } from "../../types/collection";
import type { CollectionFilterOptions } from "../../utils/collections";
import styles from "./FilterModal.module.css";

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: CollectionFilters;
  options: CollectionFilterOptions;
  onFiltersChange: (newFilters: CollectionFilters) => void;
}

export default function FilterModal({
  isOpen,
  onClose,
  filters,
  options,
  onFiltersChange,
}: FilterModalProps) {
  return (
    <SlideOver isOpen={isOpen} onClose={onClose} title="Фильтры">
      <div className={styles.content}>
        <CollectionFiltersPanel
          filters={filters}
          options={options}
          onFiltersChange={onFiltersChange}
        />
      </div>
    </SlideOver>
  );
}
