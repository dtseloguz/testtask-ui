import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import "./handle-autocomplete.css";
import { HandleAutocompleteProps } from "./handle-autocomplete-props";

export const HandleAutocomplete = (props: HandleAutocompleteProps) => {
  return (
    <Autocomplete
      className="handle-autocomplete"
      value={props.value}
      size="small"
      onChange={(event, newValue) => {
        props.setValue(newValue);
      }}
      options={props.valuesList}
      getOptionLabel={(option) => option}
      renderInput={(params) => (
        <TextField
          {...params}
          label={props.label}
          sx={{
            "& .MuiOutlinedInput-root": {
              height: "40px",
            },
          }}
        />
      )}
    />
  );
};
