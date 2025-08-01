import { useState, useEffect, useRef } from "react";
import { fetchYearsList } from "../api/meteorite-api";

export const useFetchYearsList = () => {
  const [yearsList, setYearsList] = useState<number[]>([]);
  const [loadingYearsList, setLoadingYearsList] = useState<boolean>(false);
  const [errorYearsList, setErrorYearsList] = useState<Error | unknown>(null);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    const loadData = async () => {
      try {
        setLoadingYearsList(true);
        const result = await fetchYearsList();
        setYearsList(result);
      } catch (err) {
        setErrorYearsList(err);
      } finally {
        setLoadingYearsList(false);
      }
    };

    loadData();
  }, []);

  return { yearsList, loadingYearsList, errorYearsList };
};
