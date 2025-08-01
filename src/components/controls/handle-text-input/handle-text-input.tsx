import { TextField } from "@mui/material";
import "./handle-text-input.css";
import { HandleTextInputProps } from "./handle-text-input-props";

export const HandleTextInput = ({
  value,
  setValue,
  label,
}: HandleTextInputProps) => {
  return (
    <TextField
      className="handle-text-input"
      label={label}
      variant="outlined"
      value={value}
      size="small"
      onChange={(e) => setValue(e.target.value)}
      sx={{
        "& .MuiOutlinedInput-root": {
          height: "40px",
        },
      }}
    />
  );
};
