import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import "./handle-select.css";
import { HandleSelectProps } from "./handle-select-props";
import { PropertyType } from "../../../constants/property-type";
import { SortType } from "../../../constants/sort-type";

export const HandleSelect = <T extends PropertyType | SortType | string>({
  value,
  setValue,
  valuelist,
  label,
}: HandleSelectProps<T>) => {
  const handleChange = (event: SelectChangeEvent<T>) => {
    setValue(event.target.value as T);
  };
  return (
    <FormControl fullWidth className="handle-select">
      <InputLabel id="handle-select-label-id">{label}</InputLabel>
      <Select
        labelId="handle-select-label-id"
        id="handle-select-id"
        value={value}
        size="small"
        label={label}
        onChange={(e) => handleChange(e)}
      >
        {valuelist.map((x) => (
          <MenuItem value={x}>{x}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
