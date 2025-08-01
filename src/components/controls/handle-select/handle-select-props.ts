export interface HandleSelectProps<T> {
  value: T;
  setValue: (value: T) => void;
  label: string;
  valuelist: string[];
}
