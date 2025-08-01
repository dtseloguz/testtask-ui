import { useState, useEffect, useRef } from "react";
import { fetchRecClassList } from "../api/meteorite-api";

export const useFetchRecClassList = () => {
  const [recClassList, setRecClassList] = useState<string[]>([]);
  const [loadingRecClassList, setLoadingRecClassList] =
    useState<boolean>(false);
  const [errorRecClassList, setErrorRecClassList] = useState<Error | unknown>();
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    const loadData = async () => {
      try {
        setLoadingRecClassList(true);
        const result = await fetchRecClassList();
        setRecClassList(result);
      } catch (err) {
        setErrorRecClassList(err);
      } finally {
        setLoadingRecClassList(false);
      }
    };

    loadData();
  }, []);

  return { recClassList, loadingRecClassList, errorRecClassList };
};
