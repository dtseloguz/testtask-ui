import { PropertyType } from "../constants/property-type";
import { SortType } from "../constants/sort-type";

export interface SortModel {
  property: PropertyType;
  type: SortType;
}
