import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { MeteoritsTableProps } from "./meteorits-table-props";
import { useEffect, useState } from "react";
import { MeteoritsModel } from "../../../models/meteorits-model";
import { fetchMeteorites } from "../../../api/meteorite-api";
import { LineSpinner } from "../../common/LineSpinner";

export const MeteoritesTable = ({
  filters,
  searchName,
  sort,
}: MeteoritsTableProps) => {
  const [meteorits, setMeteorits] = useState<MeteoritsModel[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchMeteorites(filters, searchName, sort);
        setMeteorits(result);
      } catch (err) {
        setError("Failed to fetch meteorites data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [filters, searchName, sort]);

  return (
    <div>
      {loading || error ? (
        <LineSpinner />
      ) : (
        <TableContainer component={Paper}>
          <Table aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell align="center">Год</TableCell>
                <TableCell align="center">Количество</TableCell>
                <TableCell align="center">Суммарная масса</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {meteorits.map((row) => (
                <TableRow>
                  <TableCell align="center">{row.year}</TableCell>
                  <TableCell align="center">{row.count}</TableCell>
                  <TableCell align="center">{row.totalMass}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
};

export default MeteoritesTable;
