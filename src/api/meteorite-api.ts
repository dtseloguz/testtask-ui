import { toast } from "react-toastify";
import { FilterModel } from "../models/filter-model";
import { MeteoritsModel } from "../models/meteorits-model";
import { SortModel } from "../models/sort-model";

const BASE_URL = "https://localhost:7144/Meteorits";

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const errorMessage =
      errorData?.message || `Ошибка HTTP: ${response.status}`;

    toast.error(errorMessage, {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });

    throw new Error(errorMessage);
  }
  return response.json();
};

export const fetchMeteorites = async (
  filters: FilterModel,
  searchName: string | null,
  sort: SortModel
): Promise<MeteoritsModel[]> => {
  const params = new URLSearchParams({
    "Sort.Property": sort.property,
    "Sort.Type": sort.type,
    ...(searchName && { Name: searchName }),
    ...(filters?.recClass && { RecClass: filters.recClass }),
    ...(filters?.year?.from && { From: filters.year.from.toString() }),
    ...(filters?.year?.to && { To: filters.year.to.toString() }),
  });

  const response = await fetch(`${BASE_URL}?${params}`);
  return handleResponse<MeteoritsModel[]>(response);
};

export const fetchYearsList = async (): Promise<number[]> => {
  const response = await fetch(`${BASE_URL}/YearsList`);
  return handleResponse<number[]>(response);
};

export const fetchRecClassList = async (): Promise<string[]> => {
  const response = await fetch(`${BASE_URL}/RecClassList`);
  return handleResponse<string[]>(response);
};
