import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import "./handle-year-range.css";
import { HandleYearRangeProps } from "./handle-year-range-props";
import { useMemo } from "react";

export const HandleYearRange = ({
  valuesList,
  value,
  setValue,
}: HandleYearRangeProps) => {
  const { fromYearOptions, toYearOptions } = useMemo(() => {
    let toOptions = valuesList;
    let fromOptions = valuesList;

    if (value?.to) {
      const toIndex = valuesList.indexOf(value.to);
      fromOptions = valuesList.slice(0, toIndex + 1);
    }

    if (value?.from) {
      const fromIndex = valuesList.indexOf(value.from);
      toOptions = valuesList.slice(fromIndex);
    }

    return {
      fromYearOptions: fromOptions,
      toYearOptions: toOptions,
    };
  }, [valuesList, value?.from, value?.to]);

  const handleFromYearChange = (newValue: number | null) => {
    setValue({ from: newValue, to: value?.to ?? null });
  };

  const handleToYearChange = (newValue: number | null) => {
    setValue({ from: value?.from ?? null, to: newValue });
  };

  return (
    <div className="handle-year-range-container">
      <Autocomplete
        className="handle-year-range-autocomplete"
        value={value?.from ?? null}
        size="small"
        onChange={(_, newValue) => handleFromYearChange(newValue)}
        options={fromYearOptions}
        getOptionLabel={(option) => option.toString()}
        renderInput={(params) => (
          <TextField
            {...params}
            label="От"
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "40px",
              },
            }}
          />
        )}
      />

      <Autocomplete
        className="handle-year-range-autocomplete"
        value={value?.to ?? null}
        size="small"
        onChange={(_, newValue) => handleToYearChange(newValue)}
        options={toYearOptions}
        getOptionLabel={(option) => option.toString()}
        renderInput={(params) => (
          <TextField
            {...params}
            label="До"
            sx={{
              "& .MuiOutlinedInput-root": {
                height: "40px",
              },
            }}
          />
        )}
      />
    </div>
  );
};
