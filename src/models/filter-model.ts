import { YearRangeModel } from "./year-range-model";

export interface FilterModel {
  year: YearRangeModel | null;
  recClass: string | null;
}
