import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";
import { MeteoritsHeader } from "./components/meteorites/meteorites-header/meteorits-header";
import { FilterModel } from "./models/filter-model";
import { SortModel } from "./models/sort-model";
import { PropertyType } from "./constants/property-type";
import { SortType } from "./constants/sort-type";
import MeteoritesTable from "./components/meteorites/meteorites-table/meteorites-table";
import { ToastContainer } from "react-toastify";

function App() {
  const [filters, setFilters] = useState<FilterModel>({
    year: null,
    recClass: null,
  });
  const [sort, setSort] = useState<SortModel>({
    property: PropertyType.Year,
    type: SortType.Asc,
  });
  const [searchName, setSearchName] = useState<string | null>(null);

  const setFiltersMemoized = useCallback(setFilters, [setFilters]);
  const setSortMemoized = useCallback(setSort, [setSort]);
  const setSearchNameMemoized = useCallback(setSearchName, [setSearchName]);

  const memoizedFilters = useMemo(() => filters, [filters]);
  const memoizedSort = useMemo(() => sort, [sort]);
  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <MeteoritsHeader
        filters={memoizedFilters}
        sort={memoizedSort}
        searchName={searchName}
        setFilters={setFiltersMemoized}
        setSort={setSortMemoized}
        setSearchName={setSearchNameMemoized}
      />
      <MeteoritesTable
        filters={memoizedFilters}
        sort={memoizedSort}
        searchName={searchName}
      />
    </div>
  );
}

export default App;
