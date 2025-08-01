import { memo, useState, useCallback, useRef, useEffect } from "react";
import { HandleAutocomplete } from "../../controls/handle-autocomplete/handle-autocomplete";
import { useFetchRecClassList } from "../../../hooks/useFetchRecClassList";
import "./meteorits-header.css";
import { MeteoritsHeaderProps } from "./meteorits-header-props";
import { useFetchYearsList } from "../../../hooks/useFetchYearsList";
import { YearRangeModel } from "../../../models/year-range-model";
import { HandleYearRange } from "../../controls/handle-year-range/handle-year-range";
import { HandleTextInput } from "../../controls/handle-text-input/handle-text-input";
import { HandleSelect } from "../../controls/handle-select/handle-select";
import { PropertyType } from "../../../constants/property-type";
import { SortType } from "../../../constants/sort-type";
import { LineSpinner } from "../../common/LineSpinner";

export const MeteoritsHeader = memo((props: MeteoritsHeaderProps) => {
  const { recClassList, loadingRecClassList, errorRecClassList } =
    useFetchRecClassList();
  const { yearsList, loadingYearsList, errorYearsList } = useFetchYearsList();
  const [localRecClass, setLocalRecClass] = useState<string | null>(
    props.filters.recClass
  );
  const [localYear, setLocalYear] = useState<YearRangeModel | null>(
    props.filters.year
  );
  const [localSearchName, setLocalSearchName] = useState<string | null>(
    props.searchName
  );
  const [localSortProperty, setLocalSortProperty] = useState<PropertyType>(
    props.sort.property
  );
  const [localSortType, setLocalSortType] = useState<SortType>(props.sort.type);

  const searchNameTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (searchNameTimeout.current) {
        clearTimeout(searchNameTimeout.current);
      }
    };
  }, []);

  const handleSearchNameChange = useCallback((value: string | null) => {
    setLocalSearchName(value);
    if (searchNameTimeout.current) {
      clearTimeout(searchNameTimeout.current);
    }

    searchNameTimeout.current = setTimeout(() => {
      props.setSearchName(value);
    }, 500);
  }, []);

  const handleRecClassChange = useCallback((value: string | null) => {
    setLocalRecClass(value);
    props.setFilters({
      ...props.filters,
      recClass: value,
    });
  }, []);

  const handleYearChange = useCallback((value: YearRangeModel | null) => {
    setLocalYear(value);
    props.setFilters({
      ...props.filters,
      year: value,
    });
  }, []);

  const handleSortPropertyChange = useCallback((value: PropertyType) => {
    setLocalSortProperty(value);
    props.setSort({
      ...props.sort,
      property: value,
    });
  }, []);

  const handleSortTypeChange = useCallback((value: SortType) => {
    setLocalSortType(value);
    props.setSort({
      ...props.sort,
      type: value,
    });
  }, []);

  return (
    <div className="meteorites-header-container">
      {loadingRecClassList ||
      loadingYearsList ||
      errorRecClassList ||
      errorYearsList ? (
        <LineSpinner />
      ) : (
        <div className="meteorites-header-filter-container">
          <HandleTextInput
            value={localSearchName}
            setValue={handleSearchNameChange}
            label="Название метеорита или его часть"
          />
          <HandleAutocomplete
            valuesList={recClassList}
            value={localRecClass}
            setValue={handleRecClassChange}
            label="Класс метеорита"
          />
          <HandleYearRange
            valuesList={yearsList}
            value={localYear}
            setValue={handleYearChange}
          />
        </div>
      )}
      <div className="meteorites-header-sort-container">
        <HandleSelect
          value={localSortProperty}
          setValue={handleSortPropertyChange}
          label="Сортировать по"
          valuelist={Object.values(PropertyType)}
        />
        <HandleSelect
          value={localSortType}
          setValue={handleSortTypeChange}
          label="Порядок сортировки"
          valuelist={Object.values(SortType)}
        />
      </div>
    </div>
  );
});
