import { FilterModel } from "../../../models/filter-model";
import { SortModel } from "../../../models/sort-model";

export interface MeteoritsTableProps {
  filters: FilterModel;
  sort: SortModel;
  searchName: string | null;
}
