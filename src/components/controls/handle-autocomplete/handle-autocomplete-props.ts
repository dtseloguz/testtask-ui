export interface HandleAutocompleteProps {
  value: string | null;
  setValue: (value: string | null) => void;
  valuesList: string[];
  label: string;
}
