import { FilterModel } from "../../../models/filter-model";
import { SortModel } from "../../../models/sort-model";

export interface MeteoritsHeaderProps {
  filters: FilterModel;
  sort: SortModel;
  searchName: string | null;
  setFilters: (newFilters: FilterModel) => void;
  setSort: (newSort: SortModel) => void;
  setSearchName: (newSearchName: string | null) => void;
}
