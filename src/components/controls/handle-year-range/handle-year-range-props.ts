import { YearRangeModel } from "../../../models/year-range-model";

export interface HandleYearRangeProps {
  value: YearRangeModel | null;
  setValue: (value: YearRangeModel | null) => void;
  valuesList: number[];
}
